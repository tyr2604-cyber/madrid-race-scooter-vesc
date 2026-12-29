"""The page must behave like the Python tools: same simulation, and a configurator that is safe."""
import json
import shutil
import subprocess
from pathlib import Path

import pytest

from tools.launch_model import simulate
from tools.lisp_params import read_params

ROOT = Path(__file__).resolve().parents[1]
FEATURES = ROOT / "docs/assets/js/features"
pytestmark = pytest.mark.skipif(shutil.which("node") is None, reason="node is not installed")


def run_js(code):
    done = subprocess.run(["node", "--input-type=module", "-e", code], capture_output=True, text=True, check=True)
    return json.loads(done.stdout)


@pytest.mark.parametrize("surface", ["asphalt", "gravel"])
@pytest.mark.parametrize("controlled", [True, False])
def test_javascript_model_matches_python(surface, controlled):
    params = json.dumps(read_params("launch_control.lisp"))
    js = run_js(f"""
        import {{ simulate }} from {json.dumps((FEATURES / "launch-model.js").as_uri())};
        const r = simulate({params}, "{surface}", {json.dumps(controlled)});
        console.log(JSON.stringify([r.t60, r.spin]));""")
    expected = simulate(surface, controlled)
    assert js == pytest.approx([expected["t60"], expected["spin"]], abs=0.011)


def test_configurator_changes_only_the_chosen_constants():
    source = (ROOT / "firmware/vesc/race.lisp").read_text(encoding="utf-8")
    result = run_js(f"""
        import {{ applyParams }} from {json.dumps((FEATURES / "configurator.js").as_uri())};
        console.log(JSON.stringify(applyParams({json.dumps(source)}, {{ "t-warn": 48, "p-floor": 0.5 }})));""")
    changed = [(a, b) for a, b in zip(source.split("\n"), result.split("\n"), strict=True) if a != b]
    assert [b.split(")")[0] for _, b in changed] == ["(def t-warn      48.000", "(def p-floor     0.500"]
