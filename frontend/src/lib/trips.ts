// Pure helpers for naming, dating and grouping a trip's bookings.
import type { Booking } from './types';

const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
const ARROW = /\s*(?:→|->|–>|—>)\s*/;

/** "Tampere & Seoul" from legs like "Helsinki → Tampere", "Helsinki → Seoul". */
export function tripName(bookings: Booking[]): string {
	const legs = bookings.map((b) => b.title.split(ARROW)).filter((parts) => parts.length === 2);
	if (!legs.length) return bookings[0]?.title || 'New trip';
	const origin = legs[0][0];
	const destinations = [...new Set(legs.map((leg) => leg[1]))].filter((d) => d && d !== origin);
	if (!destinations.length) return `${origin} trip`;
	if (destinations.length > 2) return `${destinations.slice(0, 2).join(' & ')} +${destinations.length - 2}`;
	return destinations.join(' & ');
}

interface Day {
	day: number;
	month: number; // 1–12
	weekday: string;
}

/** First date in a booking's "when", e.g. "Tue 8.12 · 14:00" or "2026-12-08". */
export function parseDay(when: string): Day | null {
	const weekday = when.match(/^(Mon|Tue|Wed|Thu|Fri|Sat|Sun)/i)?.[1] ?? '';
	const iso = when.match(/(\d{4})-(\d{2})-(\d{2})/);
	if (iso) return { day: +iso[3], month: +iso[2], weekday };
	const fi = when.match(/\b(\d{1,2})\.(\d{1,2})\b/);
	if (fi && +fi[2] >= 1 && +fi[2] <= 12) return { day: +fi[1], month: +fi[2], weekday };
	return null;
}

export function dayLabel(d: Day | null): string {
	if (!d) return 'Date to check';
	return `${d.weekday ? `${d.weekday} ` : ''}${d.day} ${MONTHS[d.month - 1]}`;
}

/** "8–9 Dec" or "30 Nov – 2 Dec". */
export function tripDates(bookings: Booking[]): string {
	const days = bookings.map((b) => parseDay(b.when)).filter((d): d is Day => d !== null);
	if (!days.length) return '';
	const first = days[0];
	const last = days[days.length - 1];
	if (first.day === last.day && first.month === last.month) return `${first.day} ${MONTHS[first.month - 1]}`;
	if (first.month === last.month) return `${first.day}–${last.day} ${MONTHS[first.month - 1]}`;
	return `${first.day} ${MONTHS[first.month - 1]} – ${last.day} ${MONTHS[last.month - 1]}`;
}

/** Times part of "Tue 8.12 · 14:00–15:40" → "14:00–15:40". */
export function bookingTimes(when: string): string {
	const parts = when.split('·');
	return parts.length > 1 ? parts.slice(1).join('·').trim() : when;
}

/** Bookings grouped by day, in trip order. */
export function itinerary(bookings: Booking[]): { label: string; items: Booking[] }[] {
	const groups: { label: string; items: Booking[] }[] = [];
	for (const b of bookings) {
		const label = dayLabel(parseDay(b.when));
		const last = groups[groups.length - 1];
		if (last && last.label === label) last.items.push(b);
		else groups.push({ label, items: [b] });
	}
	return groups;
}

export function hash(text: string): number {
	let h = 0;
	for (let i = 0; i < text.length; i++) h = (h * 31 + text.charCodeAt(i)) >>> 0;
	return h;
}

export function clockTime(ms: number): string {
	return new Date(ms).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
}

/** "Tue 8 Dec, 13:52" from a datetime-local value. */
export function contextTime(value: string): string {
	const m = value.match(/(\d{4})-(\d{2})-(\d{2})T(\d{2}):(\d{2})/);
	if (!m) return 'Now';
	const date = new Date(+m[1], +m[2] - 1, +m[3]);
	const wd = date.toLocaleDateString('en-GB', { weekday: 'short' });
	return `${wd} ${+m[3]} ${MONTHS[+m[2] - 1]}, ${m[4]}:${m[5]}`;
}
