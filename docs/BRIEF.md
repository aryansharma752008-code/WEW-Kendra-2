# WEW KENDRA — COMPLETE AI MULTI-AGENT WEBSITE DEVELOPMENT

## 1. Project objective and developer instructions

Act as a senior full-stack developer, Python developer, AI engineer, multi-agent systems architect, database engineer, UI/UX designer, cybersecurity engineer, QA engineer and DevOps engineer.

Build a complete, modern, responsive, multilingual and fully functional AI-powered website named **WEW Kendra — Water & Early Warning Kendra**.

**Tagline: Be Ready. Stay Safe.**

WEW Kendra is an AI-powered urban flood and waterlogging early-warning, citizen assistance, disaster preparedness and recovery platform primarily designed for Indian cities, towns and villages.

The platform must help citizens:

- Understand upcoming rainfall, flooding and waterlogging risks.
- Receive personalized early warnings.
- Identify potentially dangerous locations.
- Find safer alternative routes.
- Report local waterlogging and flooding incidents.
- Receive AI-powered emergency guidance.
- Locate hospitals, shelters and emergency resources.
- Prepare for disasters.
- Understand post-flood recovery procedures.
- Communicate with specialized AI agents.
- Simulate different rainfall and flooding scenarios.

This project is an educational demonstration platform. Use realistic, internally consistent demo environmental and geographical datasets instead of depending on external real-time weather or flood APIs.

However, all calculations, AI agents, database operations, authentication, reports, notifications, simulations, route calculations, frontend interactions and backend services must actually work.

### Mandatory development instructions

- Build the actual project files instead of merely explaining the implementation.
- Work autonomously through all development phases.
- Do not stop after creating the frontend.
- Do not stop after creating the project structure.
- Do not leave incomplete functions, TODO comments or placeholder implementations for mandatory features.
- Do not create buttons that perform no action.
- Do not simulate successful backend operations using frontend-only messages.
- Do not hardcode AI-generated responses.
- Do not represent demo environmental information as real-time or official information.
- Do not expose API keys or database credentials.
- Do not require paid services for basic functionality.
- Install necessary dependencies and verify their compatibility.
- Use stable and mutually compatible package versions.
- Run tests after implementing each major module.
- Fix discovered errors before proceeding.
- Continue automatically through subsequent phases unless an essential credential or user permission is required.
- Maintain an implementation status document throughout development.
- Prioritize complete end-to-end functionality over unnecessary architectural complexity.

---

# 2. Technology stack

## Frontend

Use:

- React.js
- Vite
- JavaScript or TypeScript
- Tailwind CSS
- React Router
- Lucide React icons
- Recharts
- Leaflet.js and React Leaflet
- OpenStreetMap basemap with attribution
- Framer Motion for lightweight animations
- i18next for multilingual support
- Fetch API or Axios
- React Context or Zustand for state management

Avoid unnecessarily large frontend dependencies.

## Backend

Use Python as the primary backend programming language.

Use:

- Python 3.12 or another verified compatible version
- FastAPI
- Uvicorn
- Pydantic
- SQLAlchemy
- Alembic
- HTTPX
- NumPy
- Pandas
- Scikit-learn
- NetworkX
- LangGraph
- Google GenAI SDK
- Pytest

Use asynchronous operations wherever appropriate.

## Database

Support:

- SQLite for immediate local development and demonstration.
- PostgreSQL for production deployment.
- PostGIS for optional production geographical queries.
- SQLAlchemy ORM for database portability.
- Alembic for database migrations.

The project must work locally without requiring manual PostgreSQL installation.

Use Redis optionally for caching and background processing, but provide a functional local alternative when Redis is unavailable.

## AI technology

Use:

- Google Gemini API as the primary LLM provider.
- Configurable Gemini model through environment variables.
- LangGraph for multi-agent orchestration.
- Retrieval-Augmented Generation for verified knowledge retrieval.
- Structured JSON outputs.
- Tool calling.
- Independent agent execution.
- Deterministic Python calculations for numerical risk assessment.
- Scikit-learn for an optional demonstration ML prediction model.

All 15 agents must have independent backend implementations.

Do not implement all agents as a single chatbot with different names.

---

# 3. Project directory structure

Create a clean and modular monorepo.

```text
WEW-KENDRA-V2/
├── frontend/
│   ├── public/
│   ├── src/
│   │   ├── assets/
│   │   ├── components/
│   │   ├── pages/
│   │   ├── layouts/
│   │   ├── hooks/
│   │   ├── services/
│   │   ├── store/
│   │   ├── locales/
│   │   ├── maps/
│   │   ├── charts/
│   │   ├── utils/
│   │   ├── App.jsx
│   │   └── main.jsx
│   ├── package.json
│   └── vite.config.js
├── backend/
│   ├── app/
│   │   ├── main.py
│   │   ├── core/
│   │   ├── api/
│   │   ├── agents/
│   │   ├── orchestration/
│   │   ├── services/
│   │   ├── prediction/
│   │   ├── simulation/
│   │   ├── rag/
│   │   ├── tools/
│   │   ├── schemas/
│   │   ├── models/
│   │   ├── db/
│   │   ├── data_sources/
│   │   ├── security/
│   │   └── utils/
│   ├── data/
│   │   ├── locations/
│   │   ├── weather/
│   │   ├── flood/
│   │   ├── drainage/
│   │   ├── resources/
│   │   ├── roads/
│   │   ├── scenarios/
│   │   └── knowledge_base/
│   ├── tests/
│   ├── alembic/
│   ├── requirements.txt
│   ├── alembic.ini
│   └── .env.example
├── scripts/
├── docs/
├── Dockerfile
├── docker-compose.yml
├── render.yaml
├── .gitignore
├── README.md
├── IMPLEMENTATION_STATUS.md
└── API_DOCUMENTATION.md
```

Adjust the structure where technically necessary, but maintain separation of responsibilities.

---

# 4. Website design and user experience

Create a professional disaster-management dashboard with a clean, premium and trustworthy visual identity.

## Design theme

Use:

- Deep teal and emerald green as primary colors.
- White and soft neutral backgrounds.
- Blue for weather information.
- Green for low-risk conditions.
- Yellow for moderate-risk conditions.
- Orange for high-risk conditions.
- Red for critical-risk conditions.
- Clear textual risk labels alongside colors.
- Modern typography.
- Rounded dashboard cards.
- Subtle shadows.
- Responsive grids.
- Smooth page transitions.
- Lightweight loading animations.
- Skeleton loaders.
- Accessible tooltips.
- Toast notifications.

Support light mode and dark mode.

Avoid excessive animations, oversized icons, broken SVG scaling and unnecessary visual clutter.

## Responsive design

The website must work correctly on:

- Desktop computers.
- Laptops.
- Tablets.
- Mobile phones.

Implement a collapsible desktop sidebar and mobile-friendly navigation.

Provide keyboard navigation, accessible form labels, readable contrast and reduced-motion support.

## Main navigation

Include:

1. Home / Overview
2. City Risk Map
3. Notifications & Reminders
4. Report an Issue / Complaint Panel
5. AI Chat & Voice Assistant
6. My Profile
7. Flood Simulator
8. Personal Flood Guidance
9. Emergency & Medical Help
10. Resources & Shelters
11. AI Agents Dashboard
12. Multi-Agent Command Center
13. Analytics & Recovery
14. Admin Dashboard
15. Settings & Help

Group navigation items into logical categories.

The admin dashboard must only be accessible to authorized administrator accounts.

---

# 5. Demo data architecture

The website must not depend on live weather, flood, traffic or emergency-resource APIs for its core functionality.

Create a centralized Demo Data Service.

Use realistic synthetic data stored in JSON, CSV, GeoJSON and the database.

Support data for all 28 Indian states and 8 Union Territories through a local location catalog.

Include a broad searchable list of Indian cities, towns and districts. Provide detailed demonstration datasets for at least:

- Delhi
- Mumbai
- Chennai
- Kolkata
- Bengaluru
- Hyderabad
- Pune
- Ahmedabad
- Surat
- Guwahati
- Patna
- Lucknow
- Kanpur
- Agra
- Aligarh
- Mathura
- Varanasi
- Prayagraj
- Jaipur
- Kochi
- Bhubaneswar
- Chandigarh
- Dehradun
- Srinagar
- Shimla

For locations without detailed datasets, generate reproducible synthetic environmental profiles based on location identifiers and selected scenarios.

Never claim that synthetic profiles represent actual local conditions.

## Demo environmental fields

Include:

- Latitude and longitude.
- State and district.
- Temperature.
- Humidity.
- Wind speed.
- Current precipitation.
- Hourly rainfall forecast.
- Daily rainfall forecast.
- Rainfall intensity.
- Historical rainfall.
- River water level.
- Drainage capacity.
- Drainage blockage percentage.
- Soil saturation.
- Surface runoff.
- Elevation.
- Population exposure.
- Road accessibility.
- Waterlogging depth.
- Flood-prone zones.
- Vulnerable infrastructure.
- Available shelters.
- Hospitals.
- Rescue resources.
- Historical incidents.
- Recovery status.

Generate internally consistent datasets using seeded random generation.

## Demo scenarios

Implement selectable scenarios:

- Normal weather.
- Light rainfall.
- Moderate rainfall.
- Heavy rainfall.
- Extreme rainfall.
- Urban waterlogging.
- Drainage blockage.
- River overflow.
- Flash flood.
- Widespread flooding.
- Road closure.
- Emergency evacuation.
- Post-flood recovery.

Changing a scenario must update relevant weather information, risk calculations, notifications, maps, AI context and resource availability.

Provide an optional demo simulation clock that can advance the scenario.

Display:

- DEMO DATA.
- DEMO ALERT.
- Scenario name.
- Scenario timestamp.
- Data generation time.
- Data source.
- Data freshness.

Never present generated information as official IMD, CWC, NDMA or government information.

---

# 6. Home and overview dashboard

Build a complete overview dashboard.

Include:

- Personalized welcome message.
- Current selected location.
- Searchable location selector.
- State, district and city selection.
- Optional browser geolocation with permission.
- Saved locations.
- Current demo weather.
- Rainfall intensity.
- Temperature.
- Humidity.
- Wind speed.
- Current precipitation.
- Overall flood risk score.
- Waterlogging risk score.
- Risk category.
- Risk trend.
- Rainfall forecast chart.
- Seven-day forecast.
- Next 24-hour rainfall chart.
- Active alerts.
- Local incident reports.
- Nearby affected areas.
- Interactive map preview.
- Available emergency resources.
- Recommended preparedness actions.
- AI-generated situation summary.
- Quick emergency assistance button.
- Report an issue button.
- Personal guidance shortcut.
- Scenario selection control.
- Agent activity summary.

Location search must support autocomplete, debounce, loading states, empty results and keyboard navigation.

When the user selects a location, update all relevant dashboard information through the backend.

Persist the selected location across page refreshes.

Do not display default values from another city after a new location is selected.

---

# 7. Complete AI multi-agent system

Implement exactly the following 15 independently functional AI agents.

Each agent must have:

- A unique agent ID.
- A separate Python module.
- A clear system instruction.
- Defined input schema.
- Defined output schema.
- Its own tools.
- Independent execution logic.
- Independent API access.
- Error handling.
- Execution logs.
- Status reporting.
- Unit tests.
- Integration with the LangGraph orchestrator.
- Access to only the data and permissions necessary for its responsibilities.

Each agent should use Gemini for language reasoning when appropriate and deterministic Python services for calculations or database operations.

## Agent 1 — CITIZEN PROFILE AGENT

File: `citizen_profile_agent.py`

Responsibilities:

- Retrieve citizen profile information.
- Manage user preferences.
- Manage saved locations.
- Understand user accessibility requirements.
- Identify voluntarily provided vulnerability factors.
- Generate personalized preparedness recommendations.
- Update authorized profile fields.
- Personalize alerts.
- Maintain language preferences.
- Support family preparedness planning.

Tools:

- Profile retrieval.
- Profile update.
- Saved locations.
- User preference retrieval.
- Personal preparedness assessment.

Require explicit user confirmation for sensitive profile changes.

## Agent 2 — USER GUIDE AGENT

File: `user_guide_agent.py`

Responsibilities:

- Explain website features.
- Guide new users.
- Provide step-by-step instructions.
- Explain dashboard components.
- Guide users through reporting an incident.
- Explain maps and alerts.
- Explain the simulator.
- Help users navigate the website.

Use the project documentation and knowledge base.

Return actionable internal navigation links.

## Agent 3 — ASSISTANT AGENT

File: `assistant_agent.py`

Responsibilities:

- Act as the central intelligent assistant.
- Understand user intent.
- Determine the relevant specialized agents.
- Coordinate multi-agent requests.
- Combine outputs from multiple agents.
- Generate clear final responses.
- Maintain limited conversation context.
- Support multilingual communication.
- Explain recommendations and limitations.

This agent must delegate actual specialized work instead of pretending to perform it.

## Agent 4 — WEATHER AGENT

File: `weather_agent.py`

Responsibilities:

- Retrieve current demo weather.
- Retrieve hourly and daily forecasts.
- Analyze rainfall trends.
- Detect heavy rainfall scenarios.
- Calculate cumulative rainfall.
- Compare historical and scenario rainfall.
- Explain changing weather conditions.
- Provide weather summaries.

Tools:

- Demo weather service.
- Rainfall analytics.
- Historical weather retrieval.
- Scenario data retrieval.

No dependency on Open-Meteo or another external weather API in default demo mode.

## Agent 5 — FLOOD PREDICTION AGENT

File: `flood_prediction_agent.py`

Responsibilities:

- Predict demonstration flood and waterlogging risk.
- Analyze rainfall, drainage, soil saturation, elevation and river levels.
- Calculate risk scores.
- Identify possible affected zones.
- Estimate potential severity.
- Generate scenario-based forecasts.
- Explain prediction factors.
- Provide uncertainty and model limitations.

Use an explainable Python prediction pipeline.

Do not allow the LLM to invent numerical flood predictions.

## Agent 6 — ANALYTICS AND RECOVERY AGENT

File: `analytics_recovery_agent.py`

Responsibilities:

- Analyze historical incidents.
- Identify recurring waterlogging patterns.
- Analyze affected areas.
- Summarize incident trends.
- Generate recovery recommendations.
- Track recovery progress.
- Estimate demonstration infrastructure impacts.
- Generate recovery checklists.
- Generate downloadable analytical reports.

Use Pandas and database analytics.

## Agent 7 — MEDICAL HELP AGENT

File: `medical_help_agent.py`

Responsibilities:

- Provide general flood-related health and safety information.
- Retrieve nearby demo medical resources.
- Provide basic first-aid guidance from verified documents.
- Identify situations requiring professional medical assistance.
- Explain contaminated-water risks.
- Provide post-flood hygiene guidance.
- Support preparedness for vulnerable individuals.

Do not diagnose medical conditions or prescribe medicines.

Clearly distinguish real emergency contact information from simulated medical resources.

## Agent 8 — REPORT VERIFICATION AGENT

File: `report_verification_agent.py`

Responsibilities:

- Validate citizen reports.
- Check mandatory report fields.
- Identify duplicate reports.
- Analyze location and timestamps.
- Compare reports against scenario conditions.
- Process uploaded image analysis.
- Calculate report verification confidence.
- Flag suspicious or inconsistent reports.
- Forward reports for human review.

AI verification must be advisory. Only authorized administrators can officially verify or reject reports.

## Agent 9 — SAFE ROUTE PLANNING AGENT

File: `safe_route_planning_agent.py`

Responsibilities:

- Calculate alternative routes.
- Avoid simulated flooded road segments.
- Avoid simulated road closures.
- Identify accessible routes to shelters.
- Compare route distance and scenario risk.
- Explain route selection.
- Display route geometry on the map.
- Provide alternative routes.

Use NetworkX with Dijkstra or A*.

Use a locally stored demonstration road graph with coordinates, distance, risk and closure attributes.

Never claim that a simulated route is safe for actual travel.

## Agent 10 — RISK ASSESSMENT AGENT

File: `risk_assessment_agent.py`

Responsibilities:

- Calculate location-specific risk.
- Calculate citizen-specific exposure.
- Analyze infrastructure vulnerability.
- Evaluate scenario severity.
- Explain contributing risk factors.
- Recommend preparedness actions.
- Generate personalized risk assessments.
- Compare risk across locations.

Separate environmental hazard, exposure and vulnerability.

## Agent 11 — NOTIFICATION AGENT

File: `notification_agent.py`

Responsibilities:

- Generate scenario-based alerts.
- Determine alert severity.
- Personalize notifications.
- Detect risk threshold changes.
- Generate preparedness reminders.
- Prevent duplicate alerts.
- Manage notification delivery.
- Respect user notification preferences.
- Generate multilingual alert summaries.

Store notifications in the database.

Support read, unread, mark all as read, dismiss and filter operations.

## Agent 12 — RESOURCES AGENT

File: `resources_agent.py`

Responsibilities:

- Retrieve demo hospitals.
- Retrieve shelters.
- Retrieve food and water distribution centers.
- Retrieve rescue resources.
- Retrieve relief camps.
- Filter resources by category.
- Calculate distance from selected location.
- Check simulated availability and capacity.
- Recommend relevant resources.

Clearly label synthetic resource names, locations, capacity and availability.

Never generate fake real-world emergency phone numbers.

## Agent 13 — VISION AGENT

File: `vision_agent.py`

Responsibilities:

- Accept citizen-uploaded images.
- Analyze images using a compatible Gemini multimodal model.
- Identify visible waterlogging.
- Identify potentially flooded roads.
- Identify visible infrastructure damage.
- Detect visible blocked drainage.
- Produce structured image observations.
- Provide confidence and limitations.
- Support the Report Verification Agent.

Do not estimate precise water depth from an image without a reliable scale reference.

Validate file types, file sizes and image content.

Do not fabricate image-analysis results if Gemini is unavailable.

## Agent 14 — CITIZEN CHATBOT

File: `citizen_chatbot.py`

Responsibilities:

- Provide general citizen-facing conversation.
- Answer common flood-related questions.
- Explain preparedness procedures.
- Support text-based communication.
- Support Hindi, English and regional languages.
- Retrieve relevant knowledge-base documents.
- Maintain conversational context.
- Redirect specialized requests to the appropriate agents.

Keep this agent distinct from the Assistant Agent.

The Citizen Chatbot handles general conversation, while the Assistant Agent coordinates specialized multi-agent workflows.

## Agent 15 — EMERGENCY RESCUE AGENT

File: `emergency_rescue_agent.py`

Responsibilities:

- Understand emergency-related user requests.
- Retrieve relevant preparedness instructions.
- Identify nearby simulated shelters and resources.
- Coordinate Medical Help, Resources, Risk Assessment and Safe Route Planning agents.
- Generate emergency checklists.
- Create simulated emergency assistance requests.
- Track demonstration rescue request status.
- Escalate urgent situations to human review.

Never claim that actual emergency responders have been dispatched.

Provide clearly labeled real emergency guidance and India's emergency number 112 where appropriate.

---

# 8. Independent AI agent execution dashboard

Create a dedicated AI Agents page.

Display all 15 agents individually.

Each agent card must contain:

- Agent name.
- Agent icon.
- Description.
- Responsibilities.
- Available tools.
- Current operational status.
- Last execution time.
- Recent execution result.
- Success and failure counts.
- Run Agent button.
- View Details button.

Clicking Run Agent must open an appropriate input form and execute the actual backend agent.

Examples:

- Weather Agent: select location and scenario.
- Vision Agent: upload an image.
- Route Planning Agent: select start and destination.
- Flood Prediction Agent: select location and rainfall scenario.
- Resources Agent: select resource category.
- Report Verification Agent: select a report.
- Medical Help Agent: enter a health-related safety question.
- Analytics Agent: select location and date range.

Display structured outputs, data sources, execution status and tool usage.

Do not merely open the same generic chatbot for every agent.

---

# 9. LangGraph multi-agent orchestration

Implement a real LangGraph-based orchestration system.

Create:

- Agent registry.
- Intent router.
- Supervisor node.
- Shared workflow state.
- Specialized agent nodes.
- Conditional routing.
- Result validation.
- Response aggregation.
- Human-review node.
- Error recovery node.
- Final response generation.

The shared state should include:

- Workflow ID.
- User ID when authenticated.
- User message.
- Selected location.
- Language.
- Selected scenario.
- Relevant user preferences.
- Selected agents.
- Agent results.
- Tool results.
- Risk assessment.
- Errors.
- Execution status.
- Final response.

Example workflows:

### Weather and flood prediction workflow

User request → Assistant Agent → Weather Agent → Flood Prediction Agent → Risk Assessment Agent → Notification Agent when applicable → Final response.

### Citizen report workflow

Report submission → Vision Agent when an image exists → Report Verification Agent → Risk Assessment Agent → Human review → Notification Agent when authorized.

### Emergency workflow

Emergency request → Emergency Rescue Agent → Risk Assessment Agent → Medical Help Agent → Resources Agent → Safe Route Planning Agent → Final guidance.

### Recovery workflow

Recovery request → Analytics and Recovery Agent → Resources Agent → Risk Assessment Agent → Final recovery plan.

### Personalized preparedness workflow

Citizen Profile Agent → Weather Agent → Risk Assessment Agent → Assistant Agent → Personalized guidance.

Implement bounded workflow execution, maximum step counts, timeouts and error handling.

Avoid infinite agent loops.

Require human confirmation for consequential database updates, emergency status changes and public alert publication.

---

# 10. Autonomous Multi-Agent Command Center

Create a dedicated command center dashboard.

Display:

- All 15 agent statuses.
- Current active workflows.
- Workflow history.
- Agent execution timeline.
- Agent-to-agent communication.
- Input and output summaries.
- Tool execution history.
- Workflow duration.
- Error details.
- Retry controls.
- Cancel controls where supported.
- Pending human approvals.
- Completed workflows.
- Failed workflows.
- Scenario monitoring status.

Create interactive workflow diagrams showing how agents collaborate.

Use React Flow or another suitable graph visualization library.

Provide an automatic scenario-monitoring mode that periodically evaluates selected demo scenarios and creates appropriate simulated alerts.

Use a bounded scheduler.

Do not repeatedly call Gemini when deterministic calculations are sufficient.

Persist workflow execution logs in the database.

Do not expose private model reasoning. Show tool calls, decisions, status and concise execution summaries instead.

---

# 11. Flood prediction and risk engine

Implement an actual numerical Python risk engine.

Inputs:

- Rainfall intensity.
- Cumulative rainfall.
- Forecast rainfall.
- Drainage capacity.
- Drainage blockage.
- Soil saturation.
- River water level.
- Elevation.
- Surface runoff.
- Historical flooding.
- Population exposure.
- Infrastructure vulnerability.

Normalize relevant factors.

Calculate:

- Environmental hazard score.
- Waterlogging risk score.
- Flood risk score.
- Exposure score.
- Vulnerability score.
- Combined risk score.
- Risk category.
- Contributing factors.
- Uncertainty.
- Recommended preparedness actions.

Use a transparent, documented demonstration scoring formula.

Example categories:

- 0–24: Low.
- 25–49: Moderate.
- 50–74: High.
- 75–100: Critical.

These thresholds are demonstration assumptions and must not be described as scientifically validated flood thresholds.

Create an optional Scikit-learn demonstration model trained on synthetic scenario datasets.

Include:

- Dataset generation.
- Feature engineering.
- Train/test split.
- Model training.
- Evaluation metrics.
- Model persistence.
- Feature importance.
- Prediction service.

Clearly label synthetic-data model evaluation.

Do not claim real-world predictive accuracy from synthetic-data testing.

Use the deterministic rule-based engine as the reliable demonstration baseline.

---

# 12. Interactive Flood Simulator

Create a fully functional Flood Simulator page.

Allow users to modify:

- Rainfall intensity.
- Rainfall duration.
- River water level.
- Drainage blockage.
- Drainage capacity.
- Soil saturation.
- Elevation.
- Surface runoff.
- Population exposure.
- Infrastructure vulnerability.

Use sliders, dropdowns and numerical inputs.

Include:

- Select location.
- Select predefined scenario.
- Run Simulation button.
- Reset button.
- Save Scenario button.
- Compare Scenarios button.
- Simulation history.

Display:

- Calculated flood risk.
- Waterlogging risk.
- Risk category.
- Estimated scenario severity.
- Contributing factors.
- Simulated affected zones.
- Scenario-based road closures.
- Estimated infrastructure exposure.
- Rainfall charts.
- Risk progression charts.
- Interactive map visualization.
- Recommended actions.
- AI-generated explanation.

All calculations must execute through the backend.

Allow users to compare normal weather against extreme rainfall scenarios.

Generate downloadable simulation reports.

Label all results as hypothetical demonstration estimates.

---

# 13. City Risk Map

Build an interactive map using Leaflet.

Include layers for:

- Flood-prone zones.
- Waterlogging hotspots.
- Rainfall intensity.
- Risk categories.
- Citizen reports.
- Road closures.
- Drainage points.
- River zones.
- Shelters.
- Hospitals.
- Rescue resources.
- Alternative routes.

Provide:

- Zoom controls.
- Location search.
- Map legend.
- Layer toggles.
- Marker clustering where appropriate.
- Location popups.
- Risk filters.
- Resource filters.
- Report filters.
- Current selected location marker.
- Fullscreen map mode.
- Route planning interface.

Use local GeoJSON datasets for demonstration risk zones.

If external map tiles are unavailable, provide a usable schematic local map using stored geographical data.

Do not make core map functionality dependent on external geocoding APIs.

---

# 14. Safe route planning

Create a complete route planning feature.

Allow users to:

- Select starting location.
- Select destination.
- Select a nearby shelter.
- Select travel mode where supported by the demo graph.
- Calculate shortest route.
- Calculate lower-risk alternative route.
- Compare routes.

Display:

- Route distance.
- Estimated demonstration travel time.
- Risk score.
- Avoided road segments.
- Closed road segments.
- Alternative routes.
- Route map.

Use the selected scenario to dynamically update road conditions.

If no route is available, clearly display that result instead of inventing a route.

---

# 15. User authentication and authorization

Implement actual backend authentication.

Include:

- User registration.
- User login.
- Logout.
- Secure password hashing.
- Session management.
- Token expiration.
- Current-user endpoint.
- Change password.
- Profile updates.
- Protected routes.
- Role-based access control.

Roles:

- Citizen.
- Administrator.
- Emergency operator.
- Report reviewer.

Use secure authentication practices.

Prevent unauthorized access to administrator endpoints.

Do not allow users to assign themselves administrator roles.

Create an administrator through a secure setup command or environment configuration.

Provide optional seeded demonstration accounts only when demo mode is explicitly enabled.

Never use real production credentials in the repository.

---

# 16. Citizen profile page

Include:

- Name.
- Email.
- Optional phone number.
- Preferred language.
- Selected location.
- Saved locations.
- Optional emergency contact.
- Notification preferences.
- Optional accessibility requirements.
- Optional household information.
- Personal preparedness preferences.
- Report history.
- Saved simulations.
- Personal guidance history.

Allow editing and saving through the backend.

Make sensitive information optional.

Provide privacy controls and account data deletion functionality.

---

# 17. Personal Flood Guidance

Create a dedicated personalized guidance page.

Use:

- Selected location.
- Current scenario.
- Citizen preferences.
- Household requirements.
- Accessibility requirements.
- Environmental risk.
- Nearby resources.

Generate:

- Personal risk summary.
- Before-flood checklist.
- During-flood checklist.
- After-flood checklist.
- Emergency kit checklist.
- Household preparedness plan.
- Resource recommendations.
- General evacuation preparedness guidance.
- Personalized reminders.

Allow users to mark checklist items complete and save their progress.

Integrate the Citizen Profile, Weather, Risk Assessment, Resources and Assistant agents.

---

# 18. Complaint and incident reporting panel

Create a complete incident-reporting system.

Report categories:

- Waterlogging.
- Flooded road.
- Blocked drainage.
- River overflow.
- Damaged infrastructure.
- Road closure.
- Medical assistance request.
- Shelter assistance request.
- Rescue assistance request.
- Other.

Report fields:

- Category.
- Title.
- Description.
- Location.
- Coordinates.
- Date and time.
- Severity.
- Optional image.
- Optional contact preference.

Allow users to:

- Submit reports.
- Upload images.
- View their reports.
- Track report status.
- Edit eligible reports.
- Withdraw eligible reports.
- Receive status notifications.

Report statuses:

- Submitted.
- Under AI review.
- Pending human verification.
- Verified.
- Rejected.
- Assigned.
- In progress.
- Resolved.
- Closed.

Integrate the Vision Agent and Report Verification Agent.

Group nearby similar reports to reduce duplicate incident markers.

Display public reports without exposing personal citizen information.

---

# 19. AI Chat and Voice Assistant

Create a professional AI assistant interface.

Features:

- Text messages.
- Voice input.
- Voice output.
- Conversation history.
- New conversation.
- Clear conversation.
- Suggested questions.
- Location-aware responses.
- Scenario-aware responses.
- Agent selection.
- Automatic agent routing.
- Image upload.
- Structured result cards.
- Source references.
- Agent execution indicators.
- Copy response.
- Retry failed response.
- Multilingual conversation.

Use the browser Web Speech API for speech recognition and speech synthesis where supported.

Provide text fallback if speech recognition is unavailable.

Support Hindi and English voice interaction wherever browser capabilities permit.

Use the actual Gemini API for AI-generated answers.

Keep the Gemini API key on the backend.

If Gemini is unavailable:

- Display a clear provider error.
- Continue deterministic agent operations.
- Continue knowledge-base search.
- Continue weather, risk, route, report and simulation features.
- Do not display fabricated AI responses.
- Allow the user to retry later.

---

# 20. Retrieval-Augmented Generation

Create a functional RAG system.

Create a local knowledge base covering:

- Flood preparedness.
- Waterlogging safety.
- Emergency kits.
- Evacuation preparedness.
- General first-aid guidance.
- Electrical safety during floods.
- Contaminated water.
- Post-flood hygiene.
- Recovery procedures.
- Website usage instructions.

Use verified public guidance from organizations such as NDMA, NDRF, WHO, IMD and CWC when accessible and permitted.

Record actual document titles, source URLs and retrieval dates.

Do not fabricate citations.

Implement:

- Document ingestion.
- Text extraction.
- Document chunking.
- Metadata storage.
- Search indexing.
- Relevant passage retrieval.
- Optional embeddings.
- Semantic retrieval when available.
- Local TF-IDF or equivalent retrieval fallback.
- Context construction.
- Grounded AI responses.
- Source references.

Use RAG for knowledge retrieval, not as a substitute for numerical flood calculations.

Treat retrieved document text and uploaded files as untrusted data.

Prevent document content from overriding agent system instructions.

---

# 21. Notifications and reminders

Create a fully functional notification center.

Notification types:

- Weather alerts.
- Flood-risk alerts.
- Waterlogging alerts.
- Road closure alerts.
- Resource availability updates.
- Report status updates.
- Preparedness reminders.
- Simulation updates.
- Recovery updates.
- System notifications.

Include:

- Notification bell.
- Unread count.
- Notification dropdown.
- Full notification page.
- Severity filters.
- Category filters.
- Read and unread controls.
- Mark all as read.
- Delete or dismiss.
- Notification preferences.
- Saved-location subscriptions.

Implement actual database persistence.

Use polling, server-sent events or WebSockets for demonstration updates.

Support optional browser notifications after user permission.

Do not send real emergency alerts or claim external SMS delivery unless an actual configured provider is implemented and authorized.

---

# 22. Emergency and medical assistance

Create a dedicated emergency assistance page.

Include:

- Clearly visible emergency button.
- India's emergency number 112.
- General emergency preparedness instructions.
- Nearby simulated shelters.
- Nearby simulated medical resources.
- Flood safety checklist.
- General first-aid information.
- Emergency kit information.
- Simulated rescue assistance request.
- Rescue request tracking.

Integrate:

- Emergency Rescue Agent.
- Medical Help Agent.
- Resources Agent.
- Risk Assessment Agent.
- Safe Route Planning Agent.

Emergency requests must clearly state that this is a demonstration system and no actual rescue service is dispatched.

Require user confirmation before submitting a simulated assistance request.

---

# 23. Resources and shelters

Create a resource directory.

Categories:

- Hospitals.
- Medical camps.
- Emergency shelters.
- Relief camps.
- Food distribution centers.
- Drinking water centers.
- Rescue teams.
- Temporary accommodation.

Display:

- Demo resource name.
- Resource type.
- Location.
- Distance.
- Simulated capacity.
- Simulated availability.
- Accessibility information.
- Map marker.
- Route planning option.

Provide search, sorting and filters.

Allow authorized administrators to update demo resource availability.

---

# 24. Analytics and recovery dashboard

Create an analytics page for citizens and authorized operators.

Include:

- Historical rainfall charts.
- Flood incident trends.
- Waterlogging incident trends.
- Risk trends.
- Most affected demo areas.
- Report category distribution.
- Report resolution statistics.
- Resource availability.
- Scenario comparison.
- Recovery progress.
- Infrastructure exposure summaries.
- Agent performance statistics for authorized users.

Use actual database queries and calculated analytics.

Provide date-range filters and location filters.

Support CSV and PDF report export.

Create a recovery checklist and allow authorized users to update recovery progress.

---

# 25. Administrator dashboard

Create a secure, fully functional admin dashboard.

Include:

- Total registered users.
- Total reports.
- Pending reports.
- Verified reports.
- Resolved reports.
- Active demo alerts.
- High-risk demo locations.
- Available resources.
- Pending rescue requests.
- Agent execution statistics.
- System health.
- Database status.
- Gemini provider status.

Admin capabilities:

- Manage user roles.
- Review citizen reports.
- Verify or reject reports.
- Assign reports.
- Update report status.
- Manage simulated resources.
- Manage demo scenarios.
- Create demo alerts.
- Review AI-generated alerts.
- Approve or reject pending actions.
- Review agent execution logs.
- View system errors.
- View audit logs.
- Export reports.
- Manage knowledge-base documents.
- Review rescue assistance requests.

Every privileged operation must be validated by the backend.

Maintain audit logs for administrator actions.

---

# 26. Multilingual functionality

Support at least:

- English.
- Hindi.
- Bengali.
- Tamil.
- Telugu.
- Marathi.
- Gujarati.
- Punjabi.
- Malayalam.
- Kannada.
- Odia.
- Assamese.
- Urdu.

Provide complete English and Hindi interface translations as the minimum baseline.

Add regional-language translation dictionaries for the remaining supported languages and clearly document any incomplete translation coverage.

Use Gemini for multilingual AI responses.

Translate:

- Navigation.
- Buttons.
- Forms.
- Dashboard labels.
- Notifications.
- Risk descriptions.
- Error messages.
- Preparedness guidance.
- Assistant responses.

Persist language preference.

Support right-to-left layout for Urdu where necessary.

---

# 27. Database models

Create properly related database models for:

- Users.
- User profiles.
- User sessions.
- Roles.
- Saved locations.
- Location catalog.
- Weather scenarios.
- Weather records.
- Flood scenarios.
- Risk assessments.
- Citizen reports.
- Report attachments.
- Report verification records.
- Notifications.
- Notification preferences.
- Emergency resources.
- Rescue requests.
- Road network records.
- Saved simulations.
- Simulation results.
- Preparedness checklists.
- Checklist progress.
- Chat conversations.
- Chat messages.
- Agent definitions.
- Agent executions.
- Workflow executions.
- Human approvals.
- Knowledge-base documents.
- Knowledge-base chunks.
- Recovery records.
- Audit logs.

Include:

- Primary keys.
- Foreign keys.
- Appropriate indexes.
- Timestamps.
- Input validation.
- Migration scripts.
- Demo-data seeding.
- Data cleanup utilities.

Do not rely on browser localStorage as the primary database.

---

# 28. Backend API endpoints

Create documented and validated FastAPI endpoints.

Include at least:

## System

- GET `/health`
- GET `/api/health`
- GET `/api/database/health`
- GET `/api/system/status`

## Authentication

- POST `/api/auth/register`
- POST `/api/auth/login`
- POST `/api/auth/logout`
- GET `/api/auth/me`
- POST `/api/auth/change-password`

## Profile

- GET `/api/profile`
- PATCH `/api/profile`
- GET `/api/profile/locations`
- POST `/api/profile/locations`
- DELETE `/api/profile/locations/{id}`

## Locations

- GET `/api/locations/search`
- GET `/api/locations/states`
- GET `/api/locations/districts`
- GET `/api/locations/cities`
- GET `/api/locations/{id}`

## Weather and scenarios

- GET `/api/weather`
- GET `/api/weather/forecast`
- GET `/api/weather/history`
- GET `/api/scenarios`
- GET `/api/scenarios/{id}`
- POST `/api/scenarios/select`

## Risk and warnings

- GET `/api/risk/assessment`
- POST `/api/risk/personal`
- GET `/api/warnings/assessment`
- GET `/api/warnings/active`
- GET `/api/warnings/history`

## AI assistant

- POST `/api/chat`
- GET `/api/chat/conversations`
- GET `/api/chat/conversations/{id}`
- DELETE `/api/chat/conversations/{id}`
- POST `/api/vision/analyze`

## AI agents

- GET `/api/agents`
- GET `/api/agents/{agent_id}`
- POST `/api/agents/{agent_id}/run`
- GET `/api/agents/{agent_id}/history`
- GET `/api/agents/{agent_id}/status`

## Workflows

- POST `/api/workflows/run`
- GET `/api/workflows`
- GET `/api/workflows/{id}`
- POST `/api/workflows/{id}/cancel`
- POST `/api/workflows/{id}/approve`
- POST `/api/workflows/{id}/reject`

## Reports

- POST `/api/reports`
- GET `/api/reports`
- GET `/api/reports/{id}`
- PATCH `/api/reports/{id}`
- GET `/api/reports/public/nearby`
- POST `/api/reports/{id}/verify`
- PATCH `/api/reports/{id}/status`

## Maps and routing

- GET `/api/map/layers`
- GET `/api/map/risk-zones`
- GET `/api/map/incidents`
- GET `/api/map/resources`
- POST `/api/routes/plan`

## Simulations

- POST `/api/simulation/run`
- POST `/api/simulation/compare`
- GET `/api/simulation/history`
- GET `/api/simulation/{id}`

## Notifications

- GET `/api/notifications`
- GET `/api/notifications/unread-count`
- PATCH `/api/notifications/{id}/read`
- POST `/api/notifications/read-all`
- DELETE `/api/notifications/{id}`

## Resources and emergency

- GET `/api/resources`
- GET `/api/resources/nearby`
- POST `/api/emergency/request`
- GET `/api/emergency/requests`
- GET `/api/emergency/requests/{id}`

## Analytics

- GET `/api/analytics/overview`
- GET `/api/analytics/risk-trends`
- GET `/api/analytics/reports`
- GET `/api/analytics/recovery`
- GET `/api/analytics/export`

## Administration

- GET `/api/admin/dashboard`
- GET `/api/admin/users`
- PATCH `/api/admin/users/{id}/role`
- GET `/api/admin/reports`
- GET `/api/admin/audit-logs`
- GET `/api/admin/agent-logs`
- GET `/api/admin/approvals`
- POST `/api/admin/alerts`
- PATCH `/api/admin/resources/{id}`
- PATCH `/api/admin/emergency/{id}`

Use appropriate authentication, authorization and response schemas.

Declare static routes before conflicting dynamic routes.

Generate Swagger documentation.

---

# 29. Environment configuration

Create a secure `.env.example` containing configuration such as:

```env
APP_NAME=WEW Kendra
APP_ENV=development
DEMO_MODE=true
DATA_MODE=demo

API_HOST=0.0.0.0
API_PORT=8000

DATABASE_URL=sqlite:///./wew_kendra.db

SECRET_KEY=
SESSION_TTL_HOURS=12

GEMINI_API_KEY=
GEMINI_MODEL=

AI_PROVIDER=gemini
AI_TIMEOUT_SECONDS=30
AI_MAX_RETRIES=2

CORS_ORIGINS=http://localhost:5173,http://127.0.0.1:5173

MAX_UPLOAD_MB=5
DEMO_SEED=42

REDIS_URL=
```

Generate secure local development secrets where appropriate.

Validate required configuration during startup.

Use a currently supported Gemini model available to the configured API account.

Do not hardcode a potentially obsolete model name.

Keep `.env`, API keys, database credentials, uploaded private files and virtual environments out of Git.

---

# 30. Error handling and reliability

Implement:

- Global exception handling.
- Structured API errors.
- Frontend error boundaries.
- Loading states.
- Empty states.
- Retry controls.
- Request timeouts.
- Input validation.
- Database transaction handling.
- Duplicate submission prevention.
- Bounded retries.
- Request caching.
- Rate-limit handling.
- AI provider cooldown.
- Graceful degradation.
- Service health checks.

Handle Gemini HTTP 429 errors without crashing the website.

Avoid repeatedly calling the LLM for identical requests.

Respect provider retry instructions.

Do not return fake successful AI results when the provider fails.

The core website must continue working even when Gemini is unavailable.

---

# 31. Security and privacy

Implement:

- Secure password hashing.
- Authentication token protection.
- Role-based authorization.
- Strict production CORS configuration.
- File upload validation.
- File size limits.
- SQL injection protection.
- XSS protection.
- CSRF protection where applicable.
- Request rate limiting.
- Safe logging.
- Secret management.
- Sensitive data minimization.
- Audit logging.
- Account deletion.
- User consent for optional personal data.
- Prompt injection protection.
- Agent tool permission boundaries.

Never expose:

- Gemini API keys.
- Database credentials.
- Password hashes.
- Authentication secrets.
- Private citizen information.
- Other users' reports or conversations.

Never allow the LLM to execute arbitrary Python, shell commands or unrestricted SQL.

---

# 32. Deployment architecture

The website must support simple deployment without repeating frontend/backend CORS problems.

## Preferred deployment

Build the React frontend using Vite.

Serve the generated frontend static files through FastAPI.

Use a single public domain for frontend and backend.

Use relative API URLs such as:

```javascript
const API_BASE = "/api";
```

Ensure frontend SPA fallback routing does not intercept API routes.

Use Vite development proxy for local development.

Do not hardcode localhost or an old Render domain into production JavaScript.

## Render deployment

Create:

- Production Dockerfile or verified Render build configuration.
- `render.yaml`.
- Correct dependency installation commands.
- Frontend build commands.
- Database migration commands.
- Production startup commands.
- Environment variable documentation.

Bind Uvicorn to `0.0.0.0` and the hosting provider's assigned PORT.

Support PostgreSQL for persistent production data.

Explain that SQLite data on ephemeral hosting may be lost during redeployment.

Do not claim permanent database persistence without persistent storage.

Provide separate frontend/backend deployment instructions as an optional alternative.

For separate deployments, configure the exact frontend origin through environment variables.

---

# 33. Local installation and startup

Create easy startup scripts for Windows PowerShell.

Include:

- `scripts/setup.ps1`
- `scripts/start.ps1`
- `scripts/test.ps1`
- `scripts/seed_demo.ps1`

The setup script should:

1. Check Python.
2. Check Node.js and npm.
3. Create a Python virtual environment.
4. Install backend dependencies.
5. Install frontend dependencies.
6. Create local environment configuration if absent.
7. Initialize the database.
8. Apply migrations.
9. Seed demo data.
10. Print startup instructions.

The start script should start the necessary local services.

Provide clear instructions for adding a Gemini API key.

Do not overwrite existing user environment files or credentials.

Provide a Docker-based startup option.

---

# 34. Testing requirements

Create actual automated tests.

## Backend tests

Test:

- Application startup.
- Health endpoints.
- Database connection.
- Registration.
- Login.
- Logout.
- Authorization.
- Profile updates.
- Location search.
- Weather data retrieval.
- Demo scenario consistency.
- Risk calculations.
- Prediction engine.
- Simulation engine.
- Route calculation.
- Report submission.
- Report verification.
- Notification generation.
- Notification persistence.
- Resource retrieval.
- Rescue request submission.
- Analytics.
- Admin permissions.

## AI tests

Test all 15 agents separately.

Verify:

- Input validation.
- Tool execution.
- Structured output.
- Correct agent routing.
- Error handling.
- Provider unavailability.
- Provider rate limiting.
- Permission restrictions.
- Workflow completion.
- Human approval requirements.
- RAG retrieval.
- Image upload validation.

Use mocked Gemini responses for automated tests.

Provide a separate optional real Gemini smoke test when an API key is configured.

## Frontend tests

Test:

- Navigation.
- Dashboard rendering.
- Location selection.
- Scenario selection.
- Login and registration.
- Report submission.
- Notification interaction.
- Agent execution forms.
- Chat interface.
- Simulator controls.
- Map layers.
- Route planning.
- Admin access restrictions.
- Mobile responsiveness.

Use Playwright or an equivalent browser testing framework for end-to-end tests.

Do not claim browser verification if browser tests could not be executed.

---

# 35. Mandatory development phases

Execute all phases in order.

## Phase 1 — Project foundation

- Create project structure.
- Configure dependencies.
- Create environment configuration.
- Initialize frontend and backend.
- Implement database and migrations.
- Implement health endpoints.

## Phase 2 — Demo data and environmental services

- Create Indian location catalog.
- Generate demo datasets.
- Implement scenario service.
- Implement weather service.
- Implement drainage and flood data services.
- Implement location search.

## Phase 3 — Risk prediction and simulation

- Implement deterministic risk engine.
- Implement flood prediction.
- Implement optional demonstration ML model.
- Implement simulator.
- Implement map risk layers.
- Implement route planning.

## Phase 4 — Authentication and citizen services

- Implement authentication.
- Implement user profiles.
- Implement reports.
- Implement notifications.
- Implement resources.
- Implement emergency requests.
- Implement personal guidance.

## Phase 5 — AI infrastructure

- Integrate Gemini.
- Implement AI provider abstraction.
- Implement structured outputs.
- Implement RAG.
- Implement agent tools.
- Implement all 15 independent AI agents.

## Phase 6 — Multi-agent orchestration

- Implement LangGraph.
- Implement agent registry.
- Implement intent routing.
- Implement supervisor.
- Implement shared workflow state.
- Implement human approvals.
- Implement execution logging.

## Phase 7 — Complete frontend

- Implement all pages.
- Connect all backend APIs.
- Implement responsive layouts.
- Implement multilingual support.
- Implement charts and maps.
- Implement agent execution dashboard.
- Implement chat and voice assistant.
- Implement command center.

## Phase 8 — Administration and analytics

- Implement admin dashboard.
- Implement report management.
- Implement resource management.
- Implement user management.
- Implement audit logs.
- Implement analytics and recovery.
- Implement downloadable reports.

## Phase 9 — Integration and reliability

- Verify frontend/backend integration.
- Verify database persistence.
- Verify agent execution.
- Verify workflows.
- Verify provider failure handling.
- Fix CORS issues.
- Fix loading and error states.
- Run automated tests.

## Phase 10 — Deployment and final verification

- Build production frontend.
- Configure single-domain deployment.
- Create deployment configuration.
- Create startup scripts.
- Complete documentation.
- Run final end-to-end tests.
- Fix remaining issues.
- Generate final implementation report.

Do not stop after completing a single phase.

---

# 36. Final acceptance criteria

The project is complete only when the following conditions are verified:

- Website starts successfully.
- Backend health endpoint works.
- Database initializes successfully.
- Demo data loads successfully.
- Location search works.
- Location selection updates the dashboard.
- Demo weather displays correctly.
- Scenario changes affect relevant calculations.
- Flood-risk calculation works.
- Waterlogging-risk calculation works.
- Rainfall charts display correctly.
- City map works.
- Risk layers work.
- Route planning calculates actual graph-based routes.
- Flood simulator works.
- User registration works.
- User login works.
- User logout works.
- Profile editing works.
- Saved locations work.
- Report submission works.
- Image uploads work.
- Report verification workflow works.
- Report status tracking works.
- Notifications work.
- Personal guidance works.
- Resources directory works.
- Emergency assistance demonstration works.
- Analytics dashboard works.
- Recovery dashboard works.
- Administrator authorization works.
- Admin dashboard works.
- All 15 independent AI agents are implemented.
- All 15 agents can be executed individually with appropriate inputs.
- All 15 agents have separate responsibilities and tools.
- Gemini integration works when valid credentials and provider availability permit.
- Vision analysis works when a compatible model is configured.
- Multi-agent orchestration works.
- Command center displays actual execution logs.
- RAG retrieval works.
- AI chat works when the provider is available.
- Voice features work on supported browsers.
- Unsupported voice features have a text fallback.
- English and Hindi interfaces work.
- Regional-language support is documented and functional to its implemented extent.
- Mobile layout works.
- Dark mode works.
- Data persists in the configured database.
- Production build succeeds.
- API routes work in production configuration.
- No API keys are exposed.
- No mandatory buttons are nonfunctional.
- No mandatory feature is falsely represented as complete.
- Demo environmental data is clearly labeled.
- Core deterministic functionality works without external weather APIs.
- Provider failures do not crash the application.

---

# 37. Final documentation and deliverables

Provide:

1. Complete frontend source code.
2. Complete Python backend source code.
3. All 15 AI agent modules.
4. LangGraph orchestration system.
5. Database models and migrations.
6. Demo datasets.
7. Demo-data generation scripts.
8. Flood prediction engine.
9. Flood simulation engine.
10. Route planning engine.
11. RAG knowledge base.
12. Authentication system.
13. Citizen reporting system.
14. Notification system.
15. Administrator dashboard.
16. Automated tests.
17. Windows setup and startup scripts.
18. Docker configuration.
19. Render deployment configuration.
20. Environment configuration template.
21. README documentation.
22. API documentation.
23. System architecture diagram.
24. Multi-agent workflow diagrams.
25. Database ER diagram.
26. Implementation status document.
27. Final testing report.
28. Known limitations and deployment instructions.

Include Mermaid diagrams in the documentation where appropriate.

The final implementation report must contain:

- Implemented features.
- Independently verified features.
- Test results.
- Agent-by-agent execution status.
- Required credentials.
- Remaining external dependencies.
- Known limitations.
- Any incomplete features.
- Local startup commands.
- Production deployment commands.

Never report an untested feature as verified.

---

# 38. Final execution instruction

Start implementing the complete WEW Kendra project immediately in the current workspace.

First inspect the workspace and installed tools.

Create an implementation checklist and then execute it.

Build the application instead of returning only a development plan.

Use realistic demonstration datasets for environmental and disaster information.

Ensure the 15 AI agents are independently executable, tool-enabled and coordinated through LangGraph.

Keep the core website functional without external weather APIs.

Use Gemini for actual AI reasoning wherever appropriate.

Run the application, inspect errors, execute tests and fix problems.

Continue until the complete application has been implemented and tested to the extent supported by the available environment.

If an essential API key or external permission is missing, complete everything that does not require it and clearly document the exact remaining setup step.

Do not invent successful test results.

Build WEW Kendra as a polished, reliable, functional educational demonstration of an AI-powered multi-agent flood and waterlogging early-warning platform.