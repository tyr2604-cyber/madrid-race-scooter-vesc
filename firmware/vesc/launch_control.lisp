; =============================================================================
;  launch_control.lisp — Champion of Madrid
;  Launch / traction logic for a VESC-based race scooter (LispBM, VESC firmware 6.x / 7.x)
;
;  Idea: at standstill a hub motor can make more torque than the tyre can hold.
;  Instead of a current step we ramp the motor-current limit and watch for slip.
;  Slip = wheel accelerates much faster than the current can explain.
;  On slip -> cut the limit briefly, then ramp back to the grip limit.
;
;  This file is the documented reference of the approach used on the scooter.
;  All thresholds are placeholders that MUST be tuned on the vehicle — values
;  depend on motor, wheel, tyre, rider weight and surface.
; =============================================================================

; ---- tunables ---------------------------------------------------------------
(def lc-exit-speed      16.7)   ; m/s  (~60 km/h) hand over to normal limits
(def lc-arm-speed       0.5)    ; m/s  below this we consider "standing start"
(def lc-ramp-start      0.45)   ; initial current scale at launch (0..1)
(def lc-ramp-rate       1.6)    ; scale units per second while gripping
(def lc-slip-ratio      1.35)   ; measured / expected accel above this = slip
(def lc-slip-cut        0.70)   ; multiply scale by this on slip
(def lc-min-scale       0.35)   ; never go below this during launch
(def lc-k-accel         0.020)  ; expected m/s^2 per motor amp (fit from logs)
(def lc-dt              0.005)  ; loop period, s (200 Hz)

; ---- state ------------------------------------------------------------------
(def lc-active  0)
(def lc-scale   1.0)
(def lc-v-prev  0.0)

(defun clamp (x lo hi) (if (< x lo) lo (if (> x hi) hi x)))

(defun set-scale (s)
  (progn
    (setq lc-scale (clamp s lc-min-scale 1.0))
    (conf-set 'l-current-max-scale lc-scale)))

(defun lc-step ()
  (let ((v     (get-speed))                      ; vehicle speed from ERPM, m/s
        (i-mot (get-current)))                   ; motor current, A
   (let ((a-meas (/ (- v lc-v-prev) lc-dt))      ; measured acceleration
         (a-exp  (* lc-k-accel (abs i-mot))))    ; acceleration the current explains
    (progn
      ; arm on a standing start
      (if (and (= lc-active 0) (< v lc-arm-speed))
          (progn (setq lc-active 1) (set-scale lc-ramp-start)))
      (if (= lc-active 1)
          (if (> v lc-exit-speed)
              ; launch finished -> full limits
              (progn (setq lc-active 0) (set-scale 1.0))
              ; launch running -> ramp or recover
              (if (and (> a-exp 0.5) (> a-meas (* lc-slip-ratio a-exp)))
                  (set-scale (* lc-scale lc-slip-cut))           ; slip: back off
                  (set-scale (+ lc-scale (* lc-ramp-rate lc-dt)))))) ; grip: ramp up
      (setq lc-v-prev v)))))

(loopwhile t
  (progn
    (lc-step)
    (sleep lc-dt)))
