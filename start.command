#!/bin/bash
# Double-click in Finder to start Trip Rescue: back end on :8000, front end on :5173.
# Close this Terminal window (or press Ctrl+C) to stop both.
cd "$(dirname "$0")" || exit 1
ROOT="$PWD"

if ! grep -qE '^GEMINI_API_KEY=.+' backend/.env 2>/dev/null; then
  echo "Add a line GEMINI_API_KEY=your-key to backend/.env, save it, then double-click start.command again."
  read -r -p "Press Return to close."
  exit 1
fi

echo "== Back end: installing requirements =="
cd "$ROOT/backend" || exit 1
[ -d .venv ] || python3 -m venv .venv
source .venv/bin/activate
pip install -q -r requirements.txt || { read -r -p "pip install failed. Press Return to close."; exit 1; }

echo "== Back end: starting on http://127.0.0.1:8000 =="
uvicorn main:app --port 8000 --env-file .env &
BACK=$!

echo "== Front end: starting on http://localhost:5173 =="
cd "$ROOT/frontend" || exit 1
[ -d node_modules ] || npm install
npm run dev &
FRONT=$!

trap 'kill $BACK $FRONT 2>/dev/null' EXIT INT TERM
wait
