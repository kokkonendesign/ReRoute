// App-wide state (Svelte 5 runes). Trips and chats live in the browser and are
// saved to localStorage. The back end only keeps each trip's booking text in
// memory (serverId = its trip_id) and forgets it when it restarts.
import type {
	Booking,
	DraftMessage,
	PassengerRight,
	RescueOption,
	RescuePlan,
	Scenario
} from './types';
import { tripName } from './trips';
import { SCENARIOS } from './sample';

export type Tab = 'trips' | 'chat' | 'drafts';

/** A group of bookings that belong to one journey. */
export interface TripGroup {
	id: string;
	name: string;
	rawText: string; // the pasted confirmations, sent to the AI as-is
	bookings: Booking[];
	createdAt: number;
	impacts: Record<string, string>; // booking id → impact from the latest plan
	serverId?: string; // trip_id from POST /api/trips
}

export interface ChatMessage {
	id: string;
	role: 'user' | 'assistant';
	kind: 'text' | 'plan' | 'error';
	text: string;
	plan?: RescuePlan;
	at: number;
}

export type Sheet =
	| { kind: 'option'; option: RescueOption; why: string }
	| { kind: 'rights'; rights: PassengerRight[] }
	| { kind: 'draft'; draft: DraftMessage; tripName: string }
	| { kind: 'booking'; booking: Booking; impact: string }
	| { kind: 'bookings-input'; mode: 'new' | 'add'; tripId?: string }
	| { kind: 'context' }
	| { kind: 'settings' }
	| { kind: 'trip-picker' };

export const app = $state({
	ready: false,
	loadError: '',
	tab: 'trips' as Tab,
	openTripId: '', // trip detail shown in the Trips tab ('' = list)
	activeTripId: '', // trip the assistant is talking about
	trips: [] as TripGroup[],
	chats: {} as Record<string, ChatMessage[]>,
	context: { now: '', location: '' },
	composer: '',
	language: 'auto',
	provider: '',
	model: '',
	scenarios: SCENARIOS as Scenario[],
	sheet: null as Sheet | null,
	pending: false
});

// ---------- helpers ----------

export const uid = (): string =>
	globalThis.crypto?.randomUUID?.() ?? `${Date.now().toString(36)}${Math.random().toString(36).slice(2)}`;

export function localNow(): string {
	const d = new Date();
	const pad = (n: number) => String(n).padStart(2, '0');
	return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}T${pad(d.getHours())}:${pad(d.getMinutes())}`;
}

export const getTrip = (id: string): TripGroup | undefined => app.trips.find((t) => t.id === id);

/** The trip the assistant is on: the active one, or the newest. */
export function activeTrip(): TripGroup | undefined {
	return getTrip(app.activeTripId) ?? app.trips[0];
}

export function createTrip(bookings: Booking[], rawText: string, name = ''): TripGroup {
	const trip: TripGroup = {
		id: uid(),
		name: name.trim() || tripName(bookings),
		rawText: rawText.trim(),
		bookings: bookings.map((b, i) => ({ ...b, id: `B${i + 1}` })),
		createdAt: Date.now(),
		impacts: {}
	};
	app.trips.unshift(trip);
	return app.trips[0];
}

export function addBookings(tripId: string, bookings: Booking[], rawText: string): void {
	const trip = getTrip(tripId);
	if (!trip) return;
	const start = trip.bookings.length;
	trip.bookings.push(...bookings.map((b, i) => ({ ...b, id: `B${start + i + 1}` })));
	trip.rawText = `${trip.rawText}\n\n${rawText.trim()}`.trim();
	trip.serverId = undefined; // send the longer booking text to the back end next time
}

/** Remove a trip and its conversation from this device. */
export function deleteTrip(tripId: string): void {
	app.trips = app.trips.filter((t) => t.id !== tripId);
	delete app.chats[tripId];
	if (app.activeTripId === tripId) app.activeTripId = app.trips[0]?.id ?? '';
	if (app.openTripId === tripId) app.openTripId = '';
	if (app.sheet?.kind === 'bookings-input' && app.sheet.tripId === tripId) app.sheet = null;
}

export function openTrip(tripId: string): void {
	app.tab = 'trips';
	app.openTripId = tripId;
}

export function openChat(tripId: string): void {
	app.activeTripId = tripId;
	app.tab = 'chat';
}

export const messagesFor = (tripId: string): ChatMessage[] => app.chats[tripId] ?? [];

export function pushMessage(tripId: string, message: ChatMessage): void {
	if (!app.chats[tripId]) app.chats[tripId] = [];
	app.chats[tripId].push(message);
}

// ---------- persistence ----------

const KEY = 'trip-rescue:v2';

export function loadSaved(): boolean {
	try {
		const saved = JSON.parse(localStorage.getItem(KEY) ?? 'null');
		if (!saved || !Array.isArray(saved.trips) || saved.trips.length === 0) return false;
		app.trips = saved.trips;
		app.chats = saved.chats && typeof saved.chats === 'object' ? saved.chats : {};
		app.activeTripId = typeof saved.activeTripId === 'string' ? saved.activeTripId : '';
		app.language = typeof saved.language === 'string' ? saved.language : 'auto';
		return true;
	} catch {
		return false;
	}
}

export function persist(): void {
	try {
		localStorage.setItem(
			KEY,
			JSON.stringify({
				trips: app.trips,
				chats: app.chats,
				activeTripId: app.activeTripId,
				language: app.language
			})
		);
	} catch {
		/* private mode or storage full: the app still works for this session */
	}
}

export function resetSaved(): void {
	try {
		localStorage.removeItem(KEY);
	} catch {
		/* ignore */
	}
}
