
import json
from fastapi.testclient import TestClient
from main import app

client = TestClient(app)

def test_trip_and_disruption():
    create_res = client.post(
        "/api/trips",
        json={
            "bookings_text": (
                "[Booking 1: Train] VR IC 45 Helsinki -> Tampere, 2026-12-08 14:00-15:40, Ref: VR-884920\n"
                "[Booking 2: Hotel] Lapland Hotels Arena, Check-in 16:00-22:00, Ref: LHA-55102\n"
                "[Booking 3: Flight] Finnair AY 314 TMP->HEL 14:30-15:15, AY 041 HEL->ICN 17:30, Ref: FN-9921X"
            )
        },
    )
    assert create_res.status_code == 200
    trip_id = create_res.json()["trip_id"]

    disrupt_res = client.post(
        "/api/disrupt",
        json={
            "trip_id": trip_id,
            "message": "My 14:00 train IC 45 to Tampere is cancelled.",
        },
    )
    assert disrupt_res.status_code == 200, disrupt_res.json()
    data = disrupt_res.json()

    print("\n=== DISRUPTION SOLUTION ===")
    print(json.dumps(data, indent=2, ensure_ascii=False))

    assert data["urgency_level"] in ["HIGH", "MEDIUM", "LOW"]
    assert 2 <= len(data["options"]) <= 3
    assert any(opt["is_recommended"] for opt in data["options"])