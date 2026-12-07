// Turns the back end's DisruptionResponse into the RescuePlan the chat screens show.
import type { AffectedBooking, Booking, DisruptionResponse, RescuePlan, Urgency } from './types';

export const REASSURANCE = "I'll help you. Take it easy.";

const URGENCY_LABEL: Record<string, string> = {
	HIGH: 'High urgency — act now',
	MEDIUM: 'Act soon',
	LOW: 'No rush'
};

const norm = (s: string) => s.toUpperCase().replace(/[^A-Z0-9]/g, '');

/** Every trip booking whose reference appears in the back end's booking_ref. */
function matchBookings(ref: string, bookings: Booking[]): Booking[] {
	const r = norm(ref);
	if (!r) return [];
	return bookings.filter((b) => {
		const own = norm(b.ref);
		return own && (r.includes(own) || own.includes(r));
	});
}

export function toPlan(res: DisruptionResponse, bookings: Booking[]): RescuePlan {
	const options = (res.options ?? []).map((o) => ({
		title: o.title,
		depart: '',
		arrive: o.eta,
		duration: '',
		cost: o.extra_cost,
		steps: [],
		is_recommended: o.is_recommended,
		reason: o.reason
	}));
	// Exactly one recommended option, shown first.
	let rec = options.findIndex((o) => o.is_recommended);
	if (rec < 0) rec = 0;
	options.forEach((o, i) => (o.is_recommended = i === rec));
	if (options.length) options.unshift(...options.splice(rec, 1));
	const best = options[0];

	const affected: AffectedBooking[] = [];
	for (const a of res.affected_bookings ?? []) {
		const hits = matchBookings(a.booking_ref, bookings);
		if (hits.length) for (const b of hits) affected.push({ booking_id: b.id, ref: a.booking_ref, impact: a.impact_summary });
		else affected.push({ booking_id: '', ref: a.booking_ref, impact: a.impact_summary });
	}

	const rights = res.passenger_rights;
	const urgency = (res.urgency_level ?? '') as Urgency;
	const headline = best ? `Best option: ${best.title}` : 'Here is what I found.';

	return {
		reassurance: REASSURANCE,
		urgency,
		headline,
		deadline: URGENCY_LABEL[urgency] ?? '',
		affected_bookings: affected,
		options,
		recommendation_reason: best?.reason ?? '',
		passenger_rights: rights
			? [
					{
						title: rights.entitled ? "You're entitled to help" : 'No extra entitlement found',
						detail: rights.summary,
						amount: '',
						reference_url: rights.official_url
					}
				]
			: [],
		draft_message: {
			recipient: res.draft_message?.recipient ?? '',
			channel: 'email',
			subject: res.draft_message?.subject ?? '',
			body: res.draft_message?.body ?? '',
			translation: ''
		},
		spoken_summary: [REASSURANCE, headline, best?.reason].filter(Boolean).join(' '),
		language: ''
	};
}
