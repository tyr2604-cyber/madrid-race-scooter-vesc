; =============================================================================
;  bms_guard.lisp — Champion of Madrid
;  Live battery telemetry + thermal power limit
;  Target: MKS ESC 75200, VESC firmware 7.01+ (LispBM)
;
;  * Reads the BMS values the controller receives (VESC BMS interface; a UART
;    smart BMS needs a small bridge that fills the same bms-* values).
;  * Streams a 28-byte telemetry frame to the phone app at 10 Hz.
;  * Derates the battery-current limit between T_WARN and T_MAX and keeps a
;    floor, so the pilot can always reach the finish line.
;  * Accepts a remote power cap from the team (app -> controller).
;  * Fails safe: if the BMS stops talking, a conservative fixed limit is used;
;    if the team link goes quiet, the remote cap expires.
;
;  Reference implementation of the approach; tune thresholds on the vehicle.
; =============================================================================

(def t-warn      50.0)   ; degC  derating starts
(def t-max       60.0)   ; degC  derating reaches the floor
(def p-floor     0.40)   ; never limit below 40 % -> reach the finish
(def v-cell-min  3.10)   ; V     sag protection below this cell voltage
(def bms-timeout 2.0)    ; s     BMS considered lost after this message age
(def no-bms-cap  0.60)   ;       fixed limit while BMS data is missing
(def cap-timeout 30.0)   ; s     remote cap expires without a refresh
(def period      0.1)    ; s     10 Hz telemetry

(def remote-cap  1.0)    ; 0..1, set by the team over the app link
(def cap-time    (systime))

(defun clamp (x lo hi) (if (< x lo) lo (if (> x hi) hi x)))
(defun min2 (a b) (if (< a b) a b))

; linear derating: 1.0 below t-warn, p-floor at/above t-max
(defun thermal-scale (t-cell)
  (clamp (- 1.0 (* (- 1.0 p-floor) (/ (- t-cell t-warn) (- t-max t-warn))))
         p-floor 1.0))

(defun sag-scale (v-min)
  (if (< v-min v-cell-min) 0.7 1.0))

; remote command: one byte 0..100 = power cap in percent
(defun on-app-data (data)
  (if (> (buflen data) 0)
      (progn
        (setq remote-cap (clamp (/ (bufget-u8 data 0) 100.0) p-floor 1.0))
        (setq cap-time (systime)))))

(defun event-handler ()
  (loopwhile t
    (recv
      ((event-data-rx . (? data)) (on-app-data data))
      (_ nil))))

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

(defun guard-step ()
  (progn
    (if (> (secs-since cap-time) cap-timeout) (setq remote-cap 1.0))
    (if (> (get-bms-val 'bms-msg-age) bms-timeout)
        ; no fresh BMS data: never trust zeros (0 V would look like sag)
        (let ((scale (min2 no-bms-cap remote-cap)))
          (progn
            (conf-set 'l-in-current-max-scale scale)
            (send-telemetry -1.0 -1.0 -1.0 -1.0 -1.0 -1.0 scale)))
        (let ((t-cell (get-bms-val 'bms-temp-cell-max))
              (v-tot  (get-bms-val 'bms-v-tot))
              (v-min  (get-bms-val 'bms-v-cell-min))   ; FW 6.06+
              (v-max  (get-bms-val 'bms-v-cell-max))   ; FW 6.06+
              (i-in   (get-bms-val 'bms-i-in-ic))
              (soc    (get-bms-val 'bms-soc)))
          (let ((scale (min2 (min2 (thermal-scale t-cell) (sag-scale v-min)) remote-cap)))
            (progn
              (conf-set 'l-in-current-max-scale scale)   ; battery-side limit (FW 7.01+)
              (send-telemetry t-cell v-tot v-min v-max i-in soc scale)))))))

(event-register-handler (spawn event-handler))
(event-enable 'event-data-rx)

; runs in its own thread, so this file can be combined with launch_control.lisp
(defun guard-loop ()
  (loopwhile t
    (progn
      (guard-step)
      (sleep period))))

(spawn guard-loop)
