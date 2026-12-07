import os
import uuid
from typing import List, Literal
from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel, Field
from google import genai
from google.genai import types

import time
# ... (기존 import 유지)

FALLBACK_MODEL_ID = "gemini-2.5-flash-lite"  # 환경에 맞게 조정 가능


def call_gemini_with_retry(prompt: str, max_retries: int = 3):
    models_to_try = [MODEL_ID, FALLBACK_MODEL_ID]
    last_error = None

    for model_name in models_to_try:
        for attempt in range(max_retries):
            try:
                return client.models.generate_content(
                    model=model_name,
                    contents=prompt,
                    config=types.GenerateContentConfig(
                        system_instruction=SYSTEM_INSTRUCTION,
                        response_mime_type="application/json",
                        response_schema=DisruptionResponse,
                        temperature=0.2,
                    ),
                )
            except Exception as e:
                last_error = e
                msg = str(e)
                # 503 과부하나 일시적 오류면 짧게 쉬고 재시도
                if ("503" in msg or "UNAVAILABLE" in msg) and attempt < max_retries - 1:
                    time.sleep(1.5 * (attempt + 1))
                    continue
                # 404 등 다른 모델로 넘겨야 할 오류면 다음 모델로 전환
                break

    raise last_error

app = FastAPI(title="Travel Disruption Assistant API")

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],  # 프로토타입 단계에서 프론트엔드 연동용
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# 환경변수 GEMINI_API_KEY를 자동으로 읽어옵니다.
client = genai.Client()
MODEL_ID = "gemini-3.5-flash-lite"

# 인메모리 저장소 (프로토타입용: trip_id -> raw booking text)
TRIPS_DB: dict[str, str] = {}


# --- 요청/응답 스키마 정의 ---

class TripCreateRequest(BaseModel):
    bookings_text: str = Field(..., description="기차, 호텔, 항공권 예약 내역 원문")


class TripCreateResponse(BaseModel):
    trip_id: str
    message: str


class DisruptionRequest(BaseModel):
    trip_id: str
    message: str = Field(..., description="사용자가 겪은 돌발 상황 (자연어 또는 STT 텍스트)")


class AffectedBooking(BaseModel):
    booking_ref: str
    impact_summary: str


class RecoveryOption(BaseModel):
    id: int
    title: str
    eta: str
    extra_cost: str
    is_recommended: bool
    reason: str


class PassengerRights(BaseModel):
    entitled: bool
    summary: str
    official_url: str


class DraftMessage(BaseModel):
    recipient: str
    subject: str
    body: str


class DisruptionResponse(BaseModel):
    urgency_level: Literal["HIGH", "MEDIUM", "LOW"]
    affected_bookings: List[AffectedBooking]
    options: List[RecoveryOption]
    passenger_rights: PassengerRights
    draft_message: DraftMessage


# --- 시스템 프롬프트 & 규정 컨텍스트 ---

SYSTEM_INSTRUCTION = """
You are an emergency travel disruption assistant. A traveller's trip has just broken,
and they have only a few minutes to decide what to do next.
Analyze the traveller's [Trip Bookings] and [Current Problem], then return a structured response.

[Carrier Rules & Mock Backup Timetables]
1. VR (Finnish Railways) Delay & Cancellation Rules:
   - Delays >= 60 min: 25% ticket refund; >= 120 min: 50% ticket refund.
   - Cancelled trains: Free rebooking on the next available train OR full refund.
   - Official Link: https://www.vr.fi/en/customer-service/compensation-for-delays
   - Mock Backup Options (Helsinki -> Tampere):
     * Next VR InterCity/Pendolino trains depart hourly on the hour (1h 40m travel time, free rebooking).
     * OnniBus (Coach) departs every hour at :30 from Kamppi (2h 30m travel time, €15).
2. EU Air Passenger Rights (EC 261/2004):
   - Delays >= 3 hours at final destination or cancellations within airline control:
     €250-€600 compensation depending on distance, plus duty of care (meals, hotel, re-routing).
   - Official Link: https://europa.eu/youreurope/citizens/travel/passenger-rights/air/index_en.htm
3. Hotel Check-in & Overbooking Guidance:
   - Always check late arrival cutoffs (e.g., after 22:00) to prevent no-show cancellation.
   - If a prepaid/confirmed booking is missing at check-in or the hotel is overbooked,
     request written proof of non-availability and comparable alternative accommodation at hotel/partner expense.

[Rules]
- Respond in the EXACT same language as `problem_description`.
- Provide 2 to 3 concrete recovery options (`options`).
- Mark ONLY ONE option as `is_recommended: true` and explain why clearly in `reason`.
- Include exact booking references, train/flight numbers, and updated times inside `draft_message`.
"""


# --- 엔드포인트 ---

@app.get("/health")
def health_check():
    return {"status": "ok", "model": MODEL_ID}


@app.post("/api/trips", response_model=TripCreateResponse)
def save_trip(payload: TripCreateRequest):
    if not payload.bookings_text.strip():
        raise HTTPException(status_code=400, detail="bookings_text cannot be empty")
    trip_id = f"trip_{uuid.uuid4().hex[:8]}"
    TRIPS_DB[trip_id] = payload.bookings_text.strip()
    return TripCreateResponse(trip_id=trip_id, message="Trip bookings saved.")


@app.post("/api/disrupt", response_model=DisruptionResponse)
def handle_disruption(payload: DisruptionRequest):
    bookings_text = TRIPS_DB.get(payload.trip_id)
    if not bookings_text:
        raise HTTPException(status_code=404, detail="Trip not found. Call POST /api/trips first.")

    if not os.getenv("GEMINI_API_KEY"):
        raise HTTPException(status_code=500, detail="GEMINI_API_KEY is not set.")

    prompt = f"""
[Trip Bookings]
{bookings_text}

[Current Problem]
{payload.message}
""".strip()

    try:
        response = client.models.generate_content(
            model=MODEL_ID,
            contents=prompt,
            config=types.GenerateContentConfig(
                system_instruction=SYSTEM_INSTRUCTION,
                response_mime_type="application/json",
                response_schema=DisruptionResponse,
                temperature=0.2,
            ),
        )
    except Exception as e:
        raise HTTPException(status_code=502, detail=f"LLM request failed: {str(e)}")

    if not response.text:
        raise HTTPException(status_code=502, detail="Empty response from LLM")

    return DisruptionResponse.model_validate_json(response.text)