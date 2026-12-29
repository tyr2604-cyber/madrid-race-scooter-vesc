"""Read the tunable constants, (def name value), straight from the firmware files.

The simulation, the tests and the project page all use these values, so they can never drift
away from the code that runs on the controller.
"""
import re
from pathlib import Path

FIRMWARE = Path(__file__).resolve().parents[1] / "firmware" / "vesc"
DEF = re.compile(r"^\(def\s+([a-z0-9-]+)\s+(-?\d+(?:\.\d+)?)\)", re.MULTILINE)


def read_params(filename):
    """Return {name: float} for every numeric (def ...) in a firmware file."""
    text = (FIRMWARE / filename).read_text(encoding="utf-8")
    return {name: float(value) for name, value in DEF.findall(text)}
