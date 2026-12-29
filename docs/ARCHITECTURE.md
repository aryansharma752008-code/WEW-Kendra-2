# System and workflows

```mermaid
flowchart LR
 UI[React browser] --> API[FastAPI]
 UI --> OSM[OpenStreetMap tiles]
 API --> E[Seeded scenarios]
 E --> Risk[Hazard and exposure]
 E --> G[NetworkX]
 API --> L[LangGraph]
 L --> T[15 scoped tools]
 T --> KB[TF-IDF retrieval]
 L -->|Consent and key| AI[OpenAI Responses API]
 API --> DB[(SQLite or PostgreSQL)]
```

```mermaid
flowchart TD
 Q[Message or task] --> S[Supervisor]
 S -->|forecast| A[Assistant to weather to prediction to risk to alert draft]
 S -->|report| B[Vision to verification to risk to alert draft]
 S -->|emergency training| C[Rescue to risk to medical to resources to route]
 S -->|recovery| D[Recovery to resources to risk]
 S -->|preparedness| E[Profile to weather to risk to assistant]
 S -->|direct| F[Single selected tool]
 A --> R[Aggregate validated results]
 B --> H[Pending human review]
 H --> R
 C --> R
 D --> R
 E --> R
 F --> R
 S -->|failure| X[Error record]
 X --> R
 R --> O[Local results and optional Astra explanation]
```

```mermaid
erDiagram
 USERS ||--o{ SESSIONS : owns
 USERS ||--o{ ENTRIES : records
 USERS {
   int id PK
   string email
   string password
   string role
   json profile
 }
 SESSIONS {
   string digest PK
   int owner FK
   float expiry
 }
 ENTRIES {
   int id PK
   int owner FK
   string kind
   float created
   json data
   text image
 }
```

Entry kinds include reports, notifications, simulations, emergency requests, resource changes, chat, workflows and audit events. Only session token digests are stored. Session expiry is seven days. Uploads are decoded and re-encoded as JPEG. Reports and emergency requests do not trigger real dispatch. Staff must review pending reports before their aggregated zone counts appear. Workflow approval acknowledges a review item. Report status is a separate staff decision.

## Numerical assumptions

The reproducible generator in backend/app/engine.py seeds from a place ID. Scenarios change the storm inputs and closures. All 25 named cities and the wider catalog use this procedural method. Zones are compass directions on a synthetic 3×3 lattice around a place coordinate. No actual street geometry, facilities or drainage assets are inferred.

Each normalized component is clipped to 0–100. Rainfall is 1.6 times hourly intensity. Accumulation is intensity times duration divided by 2. Forecast proxy uses duration capped at 6 hours. Drain stress is 100 times rain divided by rain plus unblocked capacity plus 1. River level is scaled by 10. Low elevation is 100 minus 3 times elevation. Historical counts, soil saturation and runoff are synthetic.

- Waterlogging combines drain stress 30%, rainfall 22%, accumulation 20%, runoff 15% and soil saturation 13%.
- Flood combines accumulation 21%, forecast 15%, river 24%, low elevation 10%, saturation 12%, runoff 10% and history 8%.
- Hazard combines waterlogging 48% and flood 52%. The final score weights hazard 80%, exposed population index 10% and infrastructure vulnerability 10%.
- Scores from 0, 25, 50 and 75 begin Low, Moderate, High and Critical bands. These cutoffs are unvalidated training assumptions. Zone offsets and depth are illustrative.
- A closed endpoint removes an edge. Remaining edges use estimated distance times one plus the two endpoint risk scores divided by 55. NetworkX computes a minimum-cost path or reports no route.
- The forecast chart is an illustrative variable storm curve. Progression is a duration sensitivity analysis at constant intensity. Neither is calibrated to an actual event.

Audit scope and rate limits are local to this implementation. Sessions and persisted logs live in the configured database. Process-local rate windows are not shared among replicas. The scenario monitor runs only while the command page is mounted, with a 72-step limit. Report review and notification publication require explicit staff actions. LangGraph has a recursion limit of 12 and a finite tool allowlist. Model output has no direct database or shell access.
