; =============================================================================
;  launch_control.lisp — Champion of Madrid
;  Launch / traction logic for a VESC-based race scooter
;  Target: MKS ESC 75200 (VESC firmware 6.02+), LispBM
;
;  At standstill a hub motor can make more torque than the tyre can hold.
;  Instead of a current step, the motor-current limit is ramped and the
;  wheel is watched for slip:
;     slip  = the wheel accelerates much faster than the motor current explains
;     grip  -> raise the limit along a ramp
;     slip  -> cut the limit briefly, then ramp back towards the grip limit
;  Above the exit speed, normal limits are restored.
;
;  Reference implementation of the approach. Every threshold is a placeholder
;  that has to be tuned on the vehicle (motor, wheel, tyre, rider, surface).
;  Closed track only.
; =============================================================================

; ---- tunables ---------------------------------------------------------------
(def lc-exit-speed   16.7)   ; m/s  (~60 km/h)  hand over to normal limits
(def lc-arm-speed    0.5)    ; m/s  below this a standing start is armed
(def lc-ramp-start   0.45)   ; current scale at the first instant (0..1)
(def lc-ramp-rate    1.6)    ; scale per second while the tyre grips
(def lc-slip-ratio   1.35)   ; measured / expected acceleration that counts as slip
(def lc-slip-cut     0.70)   ; scale multiplier on a slip event
(def lc-min-scale    0.35)   ; never limit below this during launch
(def lc-k-accel      0.020)  ; expected m/s^2 per motor amp (fit from a clean log)
(def lc-a-min        0.5)    ; m/s^2 below this the slip test is skipped (noise)
(def lc-alpha        0.15)   ; low-pass factor for the acceleration estimate
(def lc-write-step   0.01)   ; only write the config when the scale moves this much
(def lc-dt           0.005)  ; loop period, s (200 Hz)

; ---- state ------------------------------------------------------------------
(def lc-active  0)
(def lc-scale   1.0)    ; scale we want
(def lc-written 1.0)    ; scale last written to the motor config
(def lc-v-prev  0.0)
(def lc-a-filt  0.0)

(defun clamp (x lo hi) (if (< x lo) lo (if (> x hi) hi x)))

; conf-set changes the motor configuration, so it is rate-limited:
; it is only written when the value really changes (or when forced).
(defun apply-scale (s force)
  (progn
    (setq lc-scale (clamp s lc-min-scale 1.0))
    (if (or force (> (abs (- lc-scale lc-written)) lc-write-step))
        (progn
          (conf-set 'l-current-max-scale lc-scale)
          (setq lc-written lc-scale)))))

(defun lc-step ()
  (let ((v     (abs (get-speed)))       ; vehicle speed from ERPM, m/s
        (i-mot (abs (get-current))))    ; motor current, A
    (let ((a-raw (/ (- v lc-v-prev) lc-dt)))
      (progn
        ; low-pass filter: a raw derivative at 200 Hz is too noisy for a slip test
        (setq lc-a-filt (+ lc-a-filt (* lc-alpha (- a-raw lc-a-filt))))
        (let ((a-exp (* lc-k-accel i-mot)))
          (progn
            ; arm on a standing start
            (if (and (= lc-active 0) (< v lc-arm-speed))
                (progn (setq lc-active 1) (setq lc-a-filt 0.0) (apply-scale lc-ramp-start 1)))
            (if (= lc-active 1)
                (if (> v lc-exit-speed)
                    ; launch finished -> restore full limits
                    (progn (setq lc-active 0) (apply-scale 1.0 1))
                    ; launch running -> back off on slip, otherwise ramp up
                    (if (and (> a-exp lc-a-min) (> lc-a-filt (* lc-slip-ratio a-exp)))
                        (apply-scale (* lc-scale lc-slip-cut) 0)
                        (apply-scale (+ lc-scale (* lc-ramp-rate lc-dt)) 0))))))
        (setq lc-v-prev v)))))

; runs in its own thread, so this file can be combined with bms_guard.lisp
(defun launch-loop ()
  (loopwhile t
    (progn
      (lc-step)
      (sleep lc-dt))))

(spawn launch-loop)
