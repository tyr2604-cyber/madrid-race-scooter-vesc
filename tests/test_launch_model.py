import pytest

from tools.launch_model import LaunchControl, simulate
from tools.lisp_params import read_params


@pytest.mark.parametrize("surface", ["asphalt", "gravel"])
def test_launch_control_beats_full_current(surface):
    controlled, raw = simulate(surface, True), simulate(surface, False)
    assert controlled["spin"] < raw["spin"] / 1.5
    assert controlled["t60"] < raw["t60"]


def test_scale_stays_inside_its_limits():
    low = read_params("launch_control.lisp")["lc-min-scale"]
    scales = [row[3] for row in simulate("gravel")["trace"]]
    assert low <= min(scales) and max(scales) <= 1.0


def test_full_limits_return_after_the_launch():
    params = read_params("launch_control.lisp")
    control = LaunchControl(params)
    assert control.step(params["lc-exit-speed"] + 0.1, 300) == 1.0


def test_slip_cuts_the_current():
    params = read_params("launch_control.lisp")
    control = LaunchControl(params)
    before = control.scale
    control.step(0.5, 100)               # 0.5 m/s in one 5 ms step: the wheel is spinning
    assert control.scale < before
