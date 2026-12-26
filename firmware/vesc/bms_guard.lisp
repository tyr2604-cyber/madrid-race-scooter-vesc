; =============================================================================
;  bms_guard.lisp — Champion of Madrid
;  Live battery telemetry + thermal power limit (LispBM, VESC firmware 7.01+)
;
;  * Reads the BMS values the controller receives over CAN/UART.
;  * Streams a compact telemetry frame to the phone app (custom app data).
;  * Derates the motor-current limit between T_warn and T_max, keeping a
;    floor so the pilot can always reach the finish line.
;  * Accepts a remote power-limit command from the team (app -> controller).
;
;  Reference implementation of the approach; tune thresholds on the vehicle.
; =============================================================================

(def t-warn     50.0)   ; degC  derating starts
(def t-max      60.0)   ; degC  derating reaches the floor
(def p-floor    0.40)   ; never limit below 40 % -> reach the finish
(def v-cell-min 3.10)   ; V     sag protection: derate below this cell voltage
(def remote-cap 1.0)    ; 0..1  set by the team over the app link
(def period     0.1)    ; s     10 Hz telemetry

(defun clamp (x lo hi) (if (< x lo) lo (if (> x hi) hi x)))

; linear derating curve: 1.0 below t-warn, p-floor at/above t-max
(defun thermal-scale (t-cell)
  (clamp (- 1.0 (* (- 1.0 p-floor) (/ (- t-cell t-warn) (- t-max t-warn))))
         p-floor 1.0))

(defun sag-scale (v-min)
  (if (< v-min v-cell-min) 0.7 1.0))

; remote command from the app: one byte 0..100 = power cap in percent
(defun on-app-data (data)
  (setq remote-cap (clamp (/ (bufget-u8 data 0) 100.0) p-floor 1.0)))

(defun send-telemetry (t-cell v-tot v-min v-max i-in soc scale)
  (let ((buf (bufcreate 28)))
    (progn
      (bufset-f32 buf 0  t-cell)
      (bufset-f32 buf 4  v-tot)
      (bufset-f32 buf 8  v-min)
      (bufset-f32 buf 12 v-max)
      (bufset-f32 buf 16 i-in)
      (bufset-f32 buf 20 soc)
      (bufset-f32 buf 24 scale)
      (send-data buf)
      (free buf))))

(defun min3 (a b c) (if (< a b) (if (< a c) a c) (if (< b c) b c)))

(defun guard-step ()
  (let ((t-cell (get-bms-val 'bms-temp-cell-max))
        (v-tot  (get-bms-val 'bms-v-tot))
        (v-min  (get-bms-val 'bms-v-cell-min))   ; FW 6.06+
        (v-max  (get-bms-val 'bms-v-cell-max))   ; FW 6.06+
        (i-in   (get-bms-val 'bms-i-in-ic))
        (soc    (get-bms-val 'bms-soc)))
   (let ((scale (min3 (thermal-scale t-cell) (sag-scale v-min) remote-cap)))
    (progn
      (conf-set 'l-in-current-max-scale scale)   ; battery-side limit (FW 7.01+)
      (send-telemetry t-cell v-tot v-min v-max i-in soc scale)))))

; event thread: receives custom app data (team -> controller)
(defun event-handler ()
  (loopwhile t
    (recv
      ((event-data-rx . (? data)) (on-app-data data))
      (_ nil))))

(event-register-handler (spawn event-handler))
(event-enable 'event-data-rx)

(loopwhile t
  (progn
    (guard-step)
    (sleep period)))
