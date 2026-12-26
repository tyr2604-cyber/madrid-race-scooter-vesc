"""Tests for tools/accel_timer.py using synthetic, analytically known data."""
import csv
import math
import sys
from pathlib import Path

import pytest

sys.path.insert(0, str(Path(__file__).resolve().parents[1] / "tools"))
import accel_timer as at


def constant_accel(a_kmh_per_s: float, dt: float = 0.02, hold: float = 1.0, top: float = 120.0):
    """Standstill for `hold` s, then constant acceleration up to `top` km/h."""
    t, v = [], []
    time = 0.0
    while time < hold:
        t.append(time)
        v.append(0.0)
        time += dt
    speed = 0.0
    while speed < top:
        speed = a_kmh_per_s * (time - hold)
        t.append(time)
        v.append(speed)
        time += dt
    return t, v


def test_crossing_time_interpolates_linearly():
    assert at.crossing_time(0.0, 0.0, 1.0, 10.0, 5.0) == pytest.approx(0.5)


def test_constant_acceleration_matches_analytic_result():
    a = 25.0  # km/h per second
    t, v = constant_accel(a)
    runs = at.find_runs(t, v, targets=(60, 100), standstill_kmh=1.0)
    assert len(runs) == 1
    # start is interpolated at 1 km/h, so 0-60 = (60 - 1) / a
    assert runs[0].times[60] == pytest.approx((60 - 1) / a, abs=1e-6)
    assert runs[0].times[100] == pytest.approx((100 - 1) / a, abs=1e-6)


def test_result_independent_of_sample_rate():
    a = 23.8
    coarse = at.find_runs(*constant_accel(a, dt=0.1), targets=(60,))[0].times[60]
    fine = at.find_runs(*constant_accel(a, dt=0.005), targets=(60,))[0].times[60]
    assert coarse == pytest.approx(fine, abs=1e-6)


def test_two_runs_are_detected_separately():
    t1, v1 = constant_accel(30.0, top=70)
    t2, v2 = constant_accel(20.0, top=70)
    offset = t1[-1] + 0.02
    t = t1 + [offset + x for x in t2]
    v = v1 + v2
    runs = at.find_runs(t, v, targets=(60,))
    assert len(runs) == 2
    assert runs[0].times[60] < runs[1].times[60]


def test_unreached_target_is_omitted():
    runs = at.find_runs(*constant_accel(20.0, top=80), targets=(60, 100))
    assert 60 in runs[0].times and 100 not in runs[0].times


def test_rejects_non_monotonic_time():
    with pytest.raises(ValueError):
        at.find_runs([0, 2, 1], [0, 10, 20])


def test_cli_reads_vesc_style_csv(tmp_path, capsys):
    t, v = constant_accel(25.0)
    path = tmp_path / "log.csv"
    with open(path, "w", newline="") as fh:
        w = csv.writer(fh, delimiter=";")
        w.writerow(["ms_today", "speed_meters_per_sec"])
        for ti, vi in zip(t, v, strict=True):
            w.writerow([round(ti * 1000), vi / 3.6])
    code = at.main([str(path), "--time-col", "ms_today", "--time-scale", "0.001",
                    "--speed-col", "speed_meters_per_sec", "--speed-scale", "3.6"])
    out = capsys.readouterr().out
    assert code == 0
    assert "0-60 km/h" in out and "best:" in out
    assert not math.isnan(float(out.split("0-60 km/h ")[-1].split(" s")[0]))
