// Calls to the FastAPI back end in backend/main.py.
import type {
	DisruptionRequest,
	DisruptionResponse,
	HealthResponse,
	TripCreateRequest,
	TripCreateResponse
} from './types';

// Empty in development (Vite proxies /api and /health to port 8000). Set VITE_API_BASE for other setups.
const BASE: string = import.meta.env.VITE_API_BASE ?? '';

export class ApiError extends Error {
	constructor(
		message: string,
		public status: number
	) {
		super(message);
	}
}

async function request<T>(path: string, init?: RequestInit): Promise<T> {
	let res: Response;
	try {
		res = await fetch(BASE + path, {
			...init,
			headers: { 'Content-Type': 'application/json', ...(init?.headers ?? {}) }
		});
	} catch {
		throw new ApiError('Cannot reach the back end. Is it running on port 8000?', 0);
	}
	if (!res.ok) {
		let message = `${res.status} ${res.statusText}`;
		try {
			const body = await res.json();
			if (typeof body.detail === 'string') message = body.detail;
			else if (Array.isArray(body.detail))
				message = body.detail.map((d: { msg?: string }) => d.msg ?? '').join('; ');
		} catch {
			/* keep the status text */
		}
		throw new ApiError(message, res.status);
	}
	return res.json() as Promise<T>;
}

export const api = {
	health: () => request<HealthResponse>('/health'),
	createTrip: (body: TripCreateRequest) =>
		request<TripCreateResponse>('/api/trips', { method: 'POST', body: JSON.stringify(body) }),
	disrupt: (body: DisruptionRequest) =>
		request<DisruptionResponse>('/api/disrupt', { method: 'POST', body: JSON.stringify(body) })
};
