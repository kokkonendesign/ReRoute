// Sending a message to the assistant.
// The back end keeps each trip's booking text in memory under a trip_id
// (POST /api/trips) and answers one message at a time (POST /api/disrupt).
// Follow-ups therefore carry a short transcript of the conversation, plus the
// traveller's time, place and language, inside the message.
import { api, ApiError } from './api';
import { toPlan } from './plan';
import { app, getTrip, messagesFor, pushMessage, uid, type ChatMessage, type TripGroup } from './state.svelte';
import { contextTime } from './trips';

const MAX_HISTORY = 1500;

function line(m: ChatMessage): string {
	if (m.role === 'user') return `Traveller: ${m.text}`;
	return `Assistant advised: ${m.plan?.headline ?? m.text}`;
}

function history(previous: ChatMessage[]): string {
	const lines = previous.filter((m) => m.kind !== 'error').map(line);
	while (lines.length && lines.join('\n').length > MAX_HISTORY) lines.shift();
	return lines.length ? `Earlier in this conversation:\n${lines.join('\n')}\n\n` : '';
}

export function buildMessage(previous: ChatMessage[], text: string): string {
	const situation = [
		app.context.now && `Time now: ${contextTime(app.context.now)}.`,
		app.context.location && `I am at: ${app.context.location}.`
	]
		.filter(Boolean)
		.join(' ');
	const language = app.language !== 'auto' ? `\n\nPlease answer in ${app.language}.` : '';
	return `${history(previous)}${situation ? `${situation}\n` : ''}${text}${language}`;
}

/** The back end's trip_id for this trip, saving the bookings first if needed. */
async function serverTrip(trip: TripGroup, fresh = false): Promise<string> {
	if (trip.serverId && !fresh) return trip.serverId;
	const res = await api.createTrip({ bookings_text: trip.rawText });
	trip.serverId = res.trip_id;
	return res.trip_id;
}

export async function ask(tripId: string, text: string): Promise<void> {
	const trip = getTrip(tripId);
	const clean = text.trim();
	if (!trip || !clean || app.pending) return;

	const message = buildMessage(messagesFor(tripId), clean);
	pushMessage(tripId, { id: uid(), role: 'user', kind: 'text', text: clean, at: Date.now() });
	app.pending = true;
	try {
		let res;
		try {
			res = await api.disrupt({ trip_id: await serverTrip(trip), message });
		} catch (e) {
			// The back end forgets trips when it restarts: save the bookings again and retry once.
			if (!(e instanceof ApiError && e.status === 404)) throw e;
			res = await api.disrupt({ trip_id: await serverTrip(trip, true), message });
		}
		const plan = toPlan(res, trip.bookings);
		trip.impacts = Object.fromEntries(
			plan.affected_bookings.filter((a) => a.booking_id).map((a) => [a.booking_id, a.impact])
		);
		pushMessage(tripId, { id: uid(), role: 'assistant', kind: 'plan', text: plan.headline, plan, at: Date.now() });
	} catch (e) {
		pushMessage(tripId, {
			id: uid(),
			role: 'assistant',
			kind: 'error',
			text: e instanceof Error ? e.message : String(e),
			at: Date.now()
		});
	} finally {
		app.pending = false;
	}
}

/** Remove a failed answer and the question before it, then ask again. */
export async function retry(tripId: string, errorId: string): Promise<void> {
	const list = app.chats[tripId];
	if (!list) return;
	const i = list.findIndex((m) => m.id === errorId);
	const question = i > 0 && list[i - 1].role === 'user' ? list[i - 1] : null;
	if (!question) return;
	list.splice(i - 1, 2);
	await ask(tripId, question.text);
}
