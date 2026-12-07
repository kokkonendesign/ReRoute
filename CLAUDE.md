# Trip Rescue — notes for Claude Code

Hackathon prototype: a travel assistant for when a trip breaks. See README.md for the product and how to run it.

## Layout
- `backend/main.py` — the team's FastAPI + Gemini back end, one file. Do not modify it; adapt the front end instead.
  - `POST /api/trips {bookings_text}` → `{trip_id}` (in memory), `POST /api/disrupt {trip_id, message}` → `DisruptionResponse`, `GET /health`.
  - Needs `GEMINI_API_KEY` in the environment to start. `test_main.py` calls Gemini for real.
- `frontend/` — SvelteKit 2, Svelte 5 runes, TypeScript, SPA (`ssr = false`, adapter-static). Mobile-app UI: one 100dvh screen, bottom tabs, bottom sheets.
  - `src/lib/types.ts` — back-end shapes (mirror `main.py`) and front-end view shapes.
  - `src/lib/api.ts` — calls; `src/lib/plan.ts` — `DisruptionResponse` → `RescuePlan` for the screens.
  - `src/lib/chat.ts` — creates the server trip on first use, re-creates it on 404, sends time/place/language and a short transcript inside `message`.
  - `src/lib/parse.ts` — reads pasted bookings in the browser for the Trips screens. `src/lib/sample.ts` — sample trip and scenarios.
  - `src/lib/state.svelte.ts` — app state; trips and chats saved to localStorage.
  - Look: light only, colours and fonts from the team pitch deck (navy text, teal `--brand`, orange `--alert`, light-teal cards; Trebuchet MS titles, Calibri/Carlito body). Tokens in `src/app.css`.

## Commands
- Back end: `cd backend && source .venv/bin/activate && export GEMINI_API_KEY=... && uvicorn main:app --reload --port 8000`
- Front end: `cd frontend && npm run dev` (proxies `/api` and `/health` to :8000), `npm run check` for types.

## Conventions
- Never use real booking data. Never commit keys or `backend/.env`.
- Svelte 5 syntax only: `$state`, `$derived`, `$props`, `onclick=`; no `export let` or `on:click`.
