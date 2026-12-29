#!/bin/sh
set -eu
cd "$(dirname "$0")/../frontend"
npm ci
npm run build
cd ../backend
python3 -m venv .venv
.venv/bin/python -m pip install -r requirements.lock
.venv/bin/python -m alembic upgrade head
exec .venv/bin/python -m uvicorn app.main:app --host 127.0.0.1 --port "${PORT:-3000}"
