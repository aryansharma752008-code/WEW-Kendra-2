FROM node:24-bookworm-slim AS web
WORKDIR /app/frontend
COPY frontend/package*.json ./
RUN --mount=type=secret,id=ca if [ -f /run/secrets/ca ]; then export NODE_EXTRA_CA_CERTS=/run/secrets/ca; fi; npm ci --no-audit
COPY frontend/ .
RUN npm run build
FROM python:3.12-slim
WORKDIR /app/backend
COPY backend/requirements.lock .
RUN --mount=type=secret,id=ca if [ -f /run/secrets/ca ]; then export PIP_CERT=/run/secrets/ca; fi; pip install --no-cache-dir -r requirements.lock && useradd -m -u 10001 wew && mkdir /data && chown wew /data
COPY --chown=wew backend/ .
COPY --from=web /app/frontend/dist /app/frontend/dist
USER wew
ENV DATABASE_URL=sqlite:////data/wew.db AUTO_CREATE=0 PORT=3000
EXPOSE 3000
CMD ["sh","-c","alembic upgrade head && exec uvicorn app.main:app --host 0.0.0.0 --port $PORT"]
