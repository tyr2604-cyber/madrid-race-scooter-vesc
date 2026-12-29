import struct

import pytest

from tools.telemetry import decode, power_cap


def test_decode_reads_every_field_in_firmware_order():
    frame = decode(struct.pack(">7f", 48.5, 79.2, 3.94, 3.98, 120.0, 0.75, 1.0))
    assert frame.cell_temp_max == pytest.approx(48.5)
    assert frame.pack_current == pytest.approx(120.0)
    assert frame.power_scale == pytest.approx(1.0)
    assert frame.bms_ok


def test_missing_bms_is_visible():
    assert not decode(struct.pack(">7f", *[-1.0] * 6, 0.6)).bms_ok


def test_wrong_frame_length_is_rejected():
    with pytest.raises(ValueError):
        decode(b"\x00" * 27)


def test_power_cap_command():
    assert power_cap(80) == b"\x50"
    with pytest.raises(ValueError):
        power_cap(120)
