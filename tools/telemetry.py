"""Decode the 28-byte telemetry frames that firmware/vesc/bms_guard.lisp sends at 10 Hz.

    python tools/telemetry.py capture.bin        # prints one CSV row per frame
"""
import struct
import sys
from dataclasses import astuple, dataclass, fields

FRAME = struct.Struct(">7f")             # seven big-endian floats, the LispBM bufset-f32 default


@dataclass(frozen=True)
class Telemetry:
    cell_temp_max: float                 # degC
    pack_voltage: float                  # V
    cell_voltage_min: float              # V
    cell_voltage_max: float              # V
    pack_current: float                  # A
    state_of_charge: float               # 0..1
    power_scale: float                   # 0..1, limit that is applied right now

    @property
    def bms_ok(self):
        """The firmware sends -1.0 in every measurement while the BMS is silent."""
        return self.pack_voltage >= 0


def decode(frame):
    if len(frame) != FRAME.size:
        raise ValueError(f"expected {FRAME.size} bytes, got {len(frame)}")
    return Telemetry(*FRAME.unpack(frame))


def power_cap(percent):
    """Build the one-byte command that caps the power from the pit."""
    if not 0 <= percent <= 100:
        raise ValueError("percent must be 0..100")
    return bytes([round(percent)])


def main(path):
    with open(path, "rb") as file:
        data = file.read()
    print(",".join(f.name for f in fields(Telemetry)))
    for start in range(0, len(data) - FRAME.size + 1, FRAME.size):
        print(",".join(f"{value:.3f}" for value in astuple(decode(data[start:start + FRAME.size]))))


if __name__ == "__main__":
    if len(sys.argv) != 2:
        sys.exit(__doc__)
    main(sys.argv[1])
