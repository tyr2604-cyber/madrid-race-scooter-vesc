"""Desktop test bench for firmware/vesc/launch_control.lisp.

A one-dimensional model of a standing start: motor current -> wheel speed -> tyre slip -> vehicle
speed. The control step is the same algorithm, with the same constants, as the LispBM firmware.
The vehicle values are plausible assumptions, not measurements of the race scooter, so use the
model to compare strategies, not to predict lap times.

    python tools/launch_model.py                 # dry asphalt
    python tools/launch_model.py --surface gravel
"""
import argparse
import math
from dataclasses import dataclass

try:
    from tools.lisp_params import read_params
except ImportError:                      # started as a script from the tools folder
    from lisp_params import read_params

G = 9.81
DT = 0.0005                              # physics step, s
TARGET = 60 / 3.6                        # m/s
SURFACES = {"asphalt": (0.92, 0.66), "gravel": (0.60, 0.42)}   # peak and sliding grip


@dataclass(frozen=True)
class Vehicle:
    mass: float = 120.0                  # rider + scooter, kg
    radius: float = 0.14                 # wheel, m
    inertia: float = 0.11                # wheels and rotors, kg m^2
    current_max: float = 520.0           # motor current at scale 1.0, A
    base_speed: float = 17.5             # above this the motor is power-limited, m/s
    drag: float = 0.42                   # N / (m/s)^2


def grip(slip, peak, sliding):
    """Friction coefficient over slip: rises to a peak at 12 % slip, then falls to sliding grip."""
    s, best = abs(slip), 0.12
    if s < best:
        mu = peak * 2 * (s / best) / (1 + (s / best) ** 2)
    else:
        mu = sliding + (peak - sliding) * math.exp(-(s - best) / 0.18)
    return math.copysign(mu, slip)


class LaunchControl:
    """Port of lc-step."""

    def __init__(self, params):
        self.p = params
        self.scale, self.active = params["lc-ramp-start"], True
        self.v_prev = self.a_filt = 0.0
        self.cuts = 0

    def step(self, v, current):
        p = self.p
        self.a_filt += p["lc-alpha"] * ((v - self.v_prev) / p["lc-dt"] - self.a_filt)
        self.v_prev = v
        expected = p["lc-k-accel"] * current
        if not self.active:
            return self.scale
        if v > p["lc-exit-speed"]:
            self.active, self.scale = False, 1.0
        elif expected > p["lc-a-min"] and self.a_filt > p["lc-slip-ratio"] * expected:
            self.scale = max(p["lc-min-scale"], self.scale * p["lc-slip-cut"])
            self.cuts += 1
        else:
            self.scale = min(1.0, self.scale + p["lc-ramp-rate"] * p["lc-dt"])
        return self.scale


def simulate(surface="asphalt", launch_control=True, vehicle=None, seconds=8.0):
    """Run one start. Returns time to 60 km/h, seconds of wheelspin, slip cuts and a trace."""
    car = vehicle or Vehicle()
    params = read_params("launch_control.lisp")
    control = LaunchControl(params) if launch_control else None
    peak, sliding = SURFACES[surface]
    every = round(params["lc-dt"] / DT)
    v = omega = current = spin = 0.0
    scale, trace = 1.0, []
    for i in range(int(seconds / DT)):
        t, v_wheel = i * DT, max(omega * car.radius, 0.0)
        if control and i % every == 0:
            scale = control.step(v_wheel, current)
        demand = scale * car.current_max * min(1.0, car.base_speed / max(v_wheel, 0.1))
        current += (demand - current) * DT / 0.008
        slip = (v_wheel - v) / max(v_wheel, v, 0.6)
        force = grip(slip, peak, sliding) * car.mass * G
        torque = params["lc-k-accel"] * current * car.mass * car.radius
        omega += (torque - force * car.radius) / car.inertia * DT
        v += (force - car.drag * v * v) / car.mass * DT
        spin += DT if slip > 0.2 else 0.0
        if i % 40 == 0:
            trace.append((round(t, 3), v * 3.6, v_wheel * 3.6, scale))
        if v >= TARGET:
            break
    cuts = control.cuts if control else 0
    return {"t60": round(t, 2), "spin": round(spin, 2), "cuts": cuts, "trace": trace}


def main():
    parser = argparse.ArgumentParser(description=__doc__.splitlines()[0])
    parser.add_argument("--surface", choices=SURFACES, default="asphalt")
    args = parser.parse_args()
    print(f"surface: {args.surface}\n{'':22}0-60 km/h   wheelspin")
    for label, enabled in (("launch control", True), ("full current at once", False)):
        r = simulate(args.surface, enabled)
        print(f"{label:22}{r['t60']:6.2f} s   {r['spin']:6.2f} s")


if __name__ == "__main__":
    main()
