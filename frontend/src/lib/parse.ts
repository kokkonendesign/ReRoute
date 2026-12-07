// Reads pasted booking confirmations in the browser, so the trip screens can
// show them. The back end only needs the raw text (POST /api/trips); this is
// a best-effort reader for display, not something the AI depends on.
import type { Booking } from './types';

const WEEKDAYS = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
const ROUTE = /([A-Za-zÀ-ÿ][\w .'-]*?)\s*(?:->|→|–>|—>)\s*([A-Za-zÀ-ÿ][\w .'-]*?)(?=\s*(?:[,|()\n]|$|\d))/;

function splitBlocks(text: string): string[] {
	const clean = text.replace(/\r/g, '').trim();
	if (!clean) return [];
	// "[Booking 1: Train] …" headers start a new booking.
	if (/^\s*\[[^\]\n]+\]/m.test(clean)) {
		return clean
			.split(/\n(?=\s*\[[^\]\n]+\])/)
			.map((b) => b.trim())
			.filter(Boolean);
	}
	return clean
		.split(/\n\s*\n/)
		.map((b) => b.trim())
		.filter(Boolean);
}

function kindOf(block: string): string {
	const header = block.match(/^\s*\[([^\]]+)\]/)?.[1] ?? '';
	const probe = `${header} ${block}`;
	if (/flight|airline|finnair|\bAY\s?\d|\bKL\s?\d|\bSK\s?\d|airport/i.test(header || probe)) return 'flight';
	if (/hotel|check-in|property|hostel|accommodation/i.test(header || probe)) return 'hotel';
	if (/train|\bVR\b|\bIC\s?\d|rail|pendolino/i.test(header || probe)) return 'train';
	if (/bus|coach|onnibus/i.test(header || probe)) return 'bus';
	// Header said nothing useful: look at the whole block.
	if (header) {
		if (/flight|airline|finnair|\bAY\s?\d/i.test(block)) return 'flight';
		if (/hotel|check-in|property/i.test(block)) return 'hotel';
		if (/train|\bVR\b|\bIC\s?\d/i.test(block)) return 'train';
		if (/bus|coach/i.test(block)) return 'bus';
	}
	return 'other';
}

function dayOf(iso: string): string {
	const [y, m, d] = iso.split('-').map(Number);
	const date = new Date(y, m - 1, d);
	if (Number.isNaN(date.getTime()) || m < 1 || m > 12) return iso;
	return `${WEEKDAYS[date.getDay()]} ${d}.${m}`;
}

const clip = (s: string, n = 90) => (s.length > n ? `${s.slice(0, n - 1)}…` : s);

function parseBlock(block: string, kind: string): Omit<Booking, 'id'>[] {
	const body = block.replace(/^\s*\[[^\]]+\]\s*/, '');
	const ref =
		body.match(/\bRef(?:erence)?\b[:#\s]*([A-Z0-9][A-Z0-9-]{3,})/i)?.[1] ??
		body.match(/\b(?:booking|confirmation)\s*(?:no|number|code)?[:#\s]+([A-Z0-9][A-Z0-9-]{3,})/i)?.[1] ??
		'';
	const dates = [...body.matchAll(/(\d{4}-\d{2}-\d{2})/g)].map((m) => m[1]);
	const times = [...body.matchAll(/\b(\d{1,2}:\d{2})\b/g)].map((m) => m[1]);
	const prices = [...body.matchAll(/€\s?\d+(?:[.,]\d{2})?/g)].map((m) => m[0].replace(/\s/, ''));
	const numbers = [...body.matchAll(/\b(IC|S|AY|KL|SK|LH|DY|BA)\s?(\d{1,4})\b/g)].map((m) => `${m[1]} ${m[2]}`);

	if (kind === 'hotel') {
		const name =
			body.match(/(?:Property|Hotel|Accommodation)\s*:\s*([^,\n|]+)/i)?.[1] ??
			body.split(/[,\n]/)[0];
		const when = dates.length >= 2 ? `${dayOf(dates[0])} – ${dayOf(dates[1])}` : dates[0] ? dayOf(dates[0]) : '';
		const status = body.match(/(prepaid|pay at hotel|paid)/i)?.[1] ?? '';
		return [
			{
				kind,
				title: clip(name.trim(), 40),
				when,
				details: [status && status[0].toUpperCase() + status.slice(1), ...prices].filter(Boolean).join(' · ') || clip(body.replace(/\s+/g, ' ')),
				ref
			}
		];
	}

	// Flights written as "AY 314 (Tampere -> Helsinki) connecting to AY 041 (Helsinki -> Seoul)": one booking per leg.
	const legs = [...body.matchAll(/\(([^()]+?)\s*(?:->|→)\s*([^()]+?)\)/g)].map((m) => [m[1].trim(), m[2].trim()]);
	if (kind === 'flight' && legs.length > 1) {
		const day = dates[0] ? dayOf(dates[0]) : '';
		return legs.map(([from, to], i) => ({
			kind,
			title: `${from} → ${to}`,
			when: [day, times[2 * i] && `${times[2 * i]}–${times[2 * i + 1] ?? ''}`].filter(Boolean).join(' · '),
			details: [numbers[i], i < legs.length - 1 ? 'connecting flight' : ''].filter(Boolean).join(' · '),
			ref
		}));
	}

	const route = legs[0] ?? body.match(ROUTE)?.slice(1, 3).map((s) => s.trim());
	const title = route ? `${route[0].replace(/\s+Central$/i, '')} → ${route[1]}` : clip(body.split('\n')[0], 40);
	const day = dates[0] ? dayOf(dates[0]) : '';
	const span = times.length >= 2 ? `${times[0]}–${times[1]}` : times[0] ?? '';
	return [
		{
			kind,
			title,
			when: [day, span].filter(Boolean).join(' · '),
			details: [...numbers.slice(0, 2), ...prices].join(' · ') || clip(body.replace(/\s+/g, ' ')),
			ref
		}
	];
}

/** Bookings found in pasted confirmations. Always returns at least one if the text is not empty. */
export function parseBookings(text: string): Booking[] {
	const out: Omit<Booking, 'id'>[] = [];
	for (const block of splitBlocks(text)) out.push(...parseBlock(block, kindOf(block)));
	return out.map((b, i) => ({ ...b, id: `B${i + 1}` }));
}
