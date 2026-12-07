// ---------------------------------------------------------------------------
// Back end (backend/main.py). These mirror its pydantic models exactly.
// ---------------------------------------------------------------------------

export interface TripCreateRequest {
	bookings_text: string;
}

export interface TripCreateResponse {
	trip_id: string;
	message: string;
}

export interface DisruptionRequest {
	trip_id: string;
	message: string;
}

export interface ApiAffectedBooking {
	booking_ref: string;
	impact_summary: string;
}

export interface RecoveryOption {
	id: number;
	title: string;
	eta: string;
	extra_cost: string;
	is_recommended: boolean;
	reason: string;
}

export interface ApiPassengerRights {
	entitled: boolean;
	summary: string;
	official_url: string;
}

export interface ApiDraftMessage {
	recipient: string;
	subject: string;
	body: string;
}

export interface DisruptionResponse {
	urgency_level: 'HIGH' | 'MEDIUM' | 'LOW';
	affected_bookings: ApiAffectedBooking[];
	options: RecoveryOption[];
	passenger_rights: ApiPassengerRights;
	draft_message: ApiDraftMessage;
}

export interface HealthResponse {
	status: string;
	model: string;
}

// ---------------------------------------------------------------------------
// Front end only. The screens use these; lib/plan.ts converts the back end's
// DisruptionResponse into a RescuePlan.
// ---------------------------------------------------------------------------

export interface Booking {
	id: string;
	kind: string; // train | hotel | flight | bus | other
	title: string;
	when: string;
	details: string;
	ref: string;
}

export interface Scenario {
	id: string;
	label: string;
	problem: string;
	now: string;
	location: string;
}

export interface AffectedBooking {
	booking_id: string; // '' when the reference matches none of the trip's bookings
	ref: string;
	impact: string;
}

export interface RescueOption {
	title: string;
	depart: string;
	arrive: string;
	duration: string;
	cost: string;
	steps: string[];
	is_recommended: boolean;
	reason: string;
}

export interface PassengerRight {
	title: string;
	detail: string;
	amount: string;
	reference_url: string;
}

export interface DraftMessage {
	recipient: string;
	channel: string;
	subject: string;
	body: string;
	translation: string;
}

export type Urgency = 'HIGH' | 'MEDIUM' | 'LOW' | '';

export interface RescuePlan {
	reassurance?: string;
	urgency?: Urgency;
	headline: string;
	deadline: string;
	affected_bookings: AffectedBooking[];
	options: RescueOption[];
	recommendation_reason: string;
	passenger_rights: PassengerRight[];
	draft_message: DraftMessage;
	spoken_summary: string;
	language: string;
}
