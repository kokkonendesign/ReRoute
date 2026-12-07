// The team doc's sample trip and the three test scenarios. Invented data only.
import type { Booking, Scenario } from './types';

export const SAMPLE_TEXT = `[Booking 1: Train]
Operator: VR (Finnish Railways)
Route: Helsinki Central -> Tampere
Date: 2026-12-08 | Departure: 14:00 | Arrival: 15:40
Train No: IC 45 | Seat: Coach 3, Seat 24
Booking Ref: VR-884920 | Price: €29.90 (Flexible ticket)

[Booking 2: Hotel]
Property: Lapland Hotels Arena, Tampere
Check-in: 2026-12-08 (16:00 - 22:00. IMPORTANT: Notify front desk if arriving after 22:00 to avoid no-show cancellation)
Check-out: 2026-12-09 (12:00)
Booking Ref: LHA-55102 | Status: Prepaid (€145)

[Booking 3: Return Flight]
Airline: Finnair | Flight: AY 314 (Tampere -> Helsinki) connecting to AY 041 (Helsinki -> Seoul Incheon)
Date: 2026-12-09
Tampere Dep: 14:30 -> Helsinki Arr: 15:15
Helsinki Dep: 17:30 -> Seoul Arr: 12:10 (+1 day)
Booking Ref: FN-9921X (Single ticket booking)`;

export const SAMPLE_BOOKINGS: Booking[] = [
	{
		id: 'B1',
		kind: 'train',
		title: 'Helsinki → Tampere',
		when: 'Tue 8.12 · 14:00–15:40',
		details: 'VR IC 45 · coach 3 seat 24 · €29.90 flexible',
		ref: 'VR-884920'
	},
	{
		id: 'B2',
		kind: 'hotel',
		title: 'Lapland Hotels Arena',
		when: 'Tue 8.12 – Wed 9.12',
		details: 'Prepaid €145 · check-in 16–22, call if later',
		ref: 'LHA-55102'
	},
	{
		id: 'B3',
		kind: 'flight',
		title: 'Tampere → Helsinki',
		when: 'Wed 9.12 · 14:30–15:15',
		details: 'Finnair AY 314 · single booking with AY 041',
		ref: 'FN-9921X'
	},
	{
		id: 'B4',
		kind: 'flight',
		title: 'Helsinki → Seoul',
		when: 'Wed 9.12 · 17:30 → Thu 12:10',
		details: 'Finnair AY 041 · Incheon',
		ref: 'FN-9921X'
	}
];

export const SCENARIOS: Scenario[] = [
	{
		id: 'cancelled_train',
		label: 'Cancelled train',
		problem:
			"I'm at Helsinki Central Station and the 14:00 IC 45 train to Tampere was just cancelled due to a track issue. Will I make my hotel check-in and tomorrow's flight? What should I do?",
		now: '2026-12-08T13:52',
		location: 'Helsinki Central Station'
	},
	{
		id: 'lost_hotel',
		label: 'Lost hotel booking',
		problem:
			"I just arrived at Lapland Hotels Arena in Tampere and the receptionist says my booking LHA-55102 isn't in their system, and they are fully booked tonight. Help!",
		now: '2026-12-08T16:10',
		location: 'Lapland Hotels Arena reception, Tampere'
	},
	{
		id: 'delayed_flight',
		label: 'Delayed flight',
		problem:
			"It's the next day at Tampere airport. My 14:30 flight AY 314 to Helsinki is delayed by 2 hours 30 minutes because of a technical fault. I'm going to miss my connection to Seoul!",
		now: '2026-12-09T13:35',
		location: 'Tampere-Pirkkala airport'
	}
];
