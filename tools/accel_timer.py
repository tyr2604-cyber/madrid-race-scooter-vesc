#!/usr/bin/env python3
"""Measure acceleration times (e.g. 0-60, 0-100 km/h) from a speed log.

Works with any CSV that has a time column and a speed column, including
VESC Tool real-time logs. Crossing times are linearly interpolated between
samples, so results do not depend on the logging rate.

Usage:
    python tools/accel_timer.py log.csv --time-col t_s --speed-col speed_kmh
    python tools/accel_timer.py vesc_log.csv --time-col ms_today --time-scale 0.001 \
        --speed-col speed_meters_per_sec --speed-scale 3.6 --targets 60 100
"""
from __future__ import annotations

import argparse
import csv
import sys
from collections.abc import Iterable, Sequence
from dataclasses import dataclass
from itertools import pairwise

__all__ = ["AccelRun", "crossing_time", "find_runs", "load_csv", "main"]


@dataclass(frozen=True)
class AccelRun:
    """One standing-start acceleration run."""

    start_time: float
    times: dict[float, float]  # target speed (km/h) -> elapsed seconds

    def __str__(self) -> str:
        parts = [f"0-{target:g} km/h: {t:.2f} s" for target, t in sorted(self.times.items())]
        return f"run @ {self.start_time:.2f} s | " + " | ".join(parts)


def crossing_time(t0: float, v0: float, t1: float, v1: float, target: float) -> float:
    """Linearly interpolate the moment the speed crosses ``target`` between two samples."""
    if v1 == v0:
        return t1
    return t0 + (target - v0) * (t1 - t0) / (v1 - v0)


def find_runs(
    t: Sequence[float],
    v_kmh: Sequence[float],
    targets: Iterable[float] = (60.0, 100.0),
    standstill_kmh: float = 1.0,
) -> list[AccelRun]:
    """Find standing-start runs and the time to reach each target speed.

    A run starts at the last sample at or below ``standstill_kmh`` before the
    speed rises, with the exact start interpolated at the standstill threshold.
    A run ends when the speed drops back below its previous maximum target or
    the vehicle stops.
    """
    if len(t) != len(v_kmh):
        raise ValueError("time and speed columns must have the same length")
    if any(b < a for a, b in pairwise(t)):
        raise ValueError("time column must be monotonically increasing")
    targets = sorted(float(x) for x in targets)
    runs: list[AccelRun] = []
    i, n = 0, len(t)
    while i < n - 1:
        # look for a departure from standstill
        if v_kmh[i] <= standstill_kmh < v_kmh[i + 1]:
            start = crossing_time(t[i], v_kmh[i], t[i + 1], v_kmh[i + 1], standstill_kmh)
            times: dict[float, float] = {}
            pending = list(targets)
            j = i + 1
            while j < n and pending and v_kmh[j] > standstill_kmh:
                while pending and v_kmh[j - 1] < pending[0] <= v_kmh[j]:
                    tc = crossing_time(t[j - 1], v_kmh[j - 1], t[j], v_kmh[j], pending[0])
                    times[pending.pop(0)] = tc - start
                if v_kmh[j] < v_kmh[j - 1] - 5.0:  # clear deceleration -> run over
                    break
                j += 1
            if times:
                runs.append(AccelRun(start_time=start, times=times))
            i = j
        else:
            i += 1
    return runs


def load_csv(path: str, time_col: str, speed_col: str,
             time_scale: float = 1.0, speed_scale: float = 1.0) -> tuple[list[float], list[float]]:
    """Read two numeric columns from a CSV (comma or semicolon separated)."""
    with open(path, newline="", encoding="utf-8") as fh:
        sample = fh.read(4096)
        fh.seek(0)
        dialect = csv.Sniffer().sniff(sample, delimiters=",;\t")
        reader = csv.DictReader(fh, dialect=dialect)
        t, v = [], []
        for row in reader:
            try:
                t.append(float(row[time_col]) * time_scale)
                v.append(float(row[speed_col]) * speed_scale)
            except (KeyError, ValueError):
                continue
    if not t:
        raise ValueError(f"no numeric data found in columns {time_col!r}/{speed_col!r}")
    return t, v


def main(argv: Sequence[str] | None = None) -> int:
    ap = argparse.ArgumentParser(description=__doc__.splitlines()[0])
    ap.add_argument("csv")
    ap.add_argument("--time-col", default="t_s")
    ap.add_argument("--speed-col", default="speed_kmh")
    ap.add_argument("--time-scale", type=float, default=1.0, help="multiply time by this (ms -> s: 0.001)")
    ap.add_argument("--speed-scale", type=float, default=1.0,
                    help="multiply speed by this (m/s -> km/h: 3.6)")
    ap.add_argument("--targets", type=float, nargs="+", default=[60.0, 100.0])
    args = ap.parse_args(argv)

    t, v = load_csv(args.csv, args.time_col, args.speed_col, args.time_scale, args.speed_scale)
    runs = find_runs(t, v, args.targets)
    if not runs:
        print("no standing-start runs found", file=sys.stderr)
        return 1
    for run in runs:
        print(run)
    best = {tg: min(r.times[tg] for r in runs if tg in r.times)
            for tg in args.targets if any(tg in r.times for r in runs)}
    print("best: " + " | ".join(f"0-{k:g} km/h {val:.2f} s" for k, val in best.items()))
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
