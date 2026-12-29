# Implementation and test report

## Delivered

- [x] React, Vite, Tailwind, FastAPI and SQLAlchemy monorepo. Responsive overview, dark mode and multilingual controls.
- [x] Local catalog with 7,252 places covering 28 states and 8 union territories. District search, rounded geolocation lookup and saved places.
- [x] Reproducible synthetic environments, 13 scenarios, numerical risk, comparison, simulation history, 7-day and hourly charts, map and weighted graph routing.
- [x] Registration, Argon2 password hashing, expiring cookie sessions, profiles, role checks, account deletion and an interactive administrator bootstrap command.
- [x] Training reports with images, anonymous verified incident counts, reviewer controls, simulated emergency records, notifications, reminders and staff audit records.
- [x] Independently callable specialists, bounded LangGraph workflows, tool timelines, TF-IDF source retrieval and an optional consent-based OpenAI Responses integration.
- [x] SQLite migration, production asset build, private Cloud preview, Dockerfile, Compose, Render blueprint, setup scripts and documentation.
- [ ] Live OpenAI authentication, generated answer quality and provider image analysis require an authorized server-side OPENAI_API_KEY with model access.
- [ ] Public deployment, production validation and the residual scope below.

## Verification

27 pytest cases passed on Python 3.12 with SQLite. This includes a parametrized case for each of the 15 specialist nodes, six graph sequences, scoring and closures, login, protected roles, profile persistence, upload and image privacy, approval, unread state, emergency training records, account isolation, origin checks, mocked provider failure and mocked Responses tool calling. All 87 method/path pairs requested in the brief were present in generated OpenAPI. Route presence is not a functional test of every permutation. The Alembic initial upgrade ran on a fresh database.

Desktop Chromium at 1440×960 and mobile Chromium at 390×844 displayed the dashboard. Guest navigation smoke tests covered 13 additional pages at 390 px and a route and command workflow. A separate mobile journey exercised registration, incident submission, agent execution, Mathura search, Hindi settings, dark mode and test-account cleanup. UI tests in scripts use an external Playwright installation and system Chromium. Run on an isolated test instance with no real accounts. Use python scripts/browser_test.py and python scripts/journey.py after starting port 3000. Browser voice, GPS permissions, every admin UI operation and physical phones were not verified.

The optional random forest was trained on 3,000 generated examples with a 20% test split. MAE was 2.72 points against the synthetic formula. This does not measure prediction accuracy for real floods. Recreate the model locally with python -m app.train. The generated binary is excluded from source archives.

## Specialist test matrix

Each row passed direct LangGraph node invocation with a training scene. This tests execution, not expert judgment. Generated language and external vision were not tested live.

| ID | Specialist | Locally exercised result |
|---|---|---|
| 1 | Citizen profile | Household preparation |
| 2 | User guide | Navigation guidance |
| 3 | Assistant | Risk action and retrieval |
| 4 | Weather | Forecast aggregation |
| 5 | Flood prediction | Scores and drivers |
| 6 | Analytics and recovery | Recovery and closure summary |
| 7 | Medical help | Emergency references |
| 8 | Report verification | Review flags and evidence metadata |
| 9 | Route planning | NetworkX result |
| 10 | Risk assessment | Deterministic risk factors |
| 11 | Notification | Threshold and draft |
| 12 | Resources | Capacity aggregate |
| 13 | Vision | No-image behavior and report image metadata |
| 14 | Citizen chatbot | Local source retrieval |
| 15 | Emergency rescue | Training context and emergency contacts |

## Limits and departures from the full brief

- The supplied brief asked for synthetic data. All cities including the 25 named examples use the same seeded procedural system with different inputs. There are no surveyed neighborhood datasets, validated city-specific flood models or real emergency integrations. The map requires network access for tiles. Do not use the training lattice as a street route.
- GPT-6.3 Astra replaces Gemini at the user's request. It can choose a constrained read-only workflow and explain tool results with consent. Local specialists are Python functions, not 15 independent hosted language models. The tools share request schemas and generic orchestration instructions. Without model access, the chat returns tool outputs and references. It has single-turn history rather than threaded model memory.
- The incident workflow checks metadata and duplicate indicators. It cannot establish truth. Final report status and publication are staff actions. Report coordinates correspond to a selected simulated zone, time is server submission time and the lifecycle is simplified. Emergency requests are stored for training only.
- The command timeline uses expandable results rather than a full editable graph. It records completed tools and review items, not streaming intermediate reasoning. Cancellation applies to pending reviews, not running HTTP calls. Notification polling and the small simulation clock depend on an open page. No OS push, SMS, email or automatic saved-city monitoring is configured. Recent record queries are capped at 200 rows.
- English is the fallback. Hindi covers navigation, primary forms, risk and scenarios, with some secondary text, reference excerpts and tool outputs still in English. The other 11 language packs contain four navigation terms each. Voice depends on device support. Advanced analytics, exports, per-agent filters, custom user preferences and location-specific guidance are partial.
- SQLite and browser tests were local. PostgreSQL, Windows scripts, Render and optional external integrations were not verified. PostGIS and Redis are not required or configured. This is a training implementation, not a production public-safety service. The frontend build warns about a large JS bundle. Review privacy, security, accessibility, data retention and operational readiness before wider distribution.

See README.md for setup, commands, credentials and hosting. docs/ARCHITECTURE.md covers assumptions, controls and diagrams.

Docker Compose configuration validation and a Docker image build succeeded with the trusted CA bundle. A later image rebuild after frontend adjustments ran out of temporary Docker storage. After clearing build cache, the existing image with the final Vite output mounted read-only started, applied its migration and served /api/health and /. The source archive includes the final frontend build. A clean image rebuild of the last UI revision has not been verified.
