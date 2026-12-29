# WEW Kendra API

Run the server and open /docs for interactive schemas or /openapi.json for the complete specification. Session cookie wew is issued by registration and login. Send JSON except for report submission and vision which take multipart form data. All environmental values are synthetic. Protected operations require a signed-in account and appropriate role.

| Method | Route | Operation |
|---|---|---|
| GET |`/api/database/health`| Health |
| GET |`/api/system/status`| Health |
| GET |`/api/health`| Health |
| GET |`/health`| Health |
| POST |`/api/auth/register`| Register |
| POST |`/api/auth/login`| Signin |
| GET |`/api/profile`| Me |
| DELETE |`/api/profile`| Erase |
| PATCH |`/api/profile`| Edit |
| GET |`/api/auth/me`| Me |
| POST |`/api/auth/logout`| Logout |
| POST |`/api/auth/change-password`| Change |
| GET |`/api/profile/locations`| Saved |
| POST |`/api/profile/locations`| Addcity |
| DELETE |`/api/profile/locations/{id}`| Delcity |
| GET |`/api/locations/states`| States |
| GET |`/api/locations/districts`| Districts |
| GET |`/api/locations/cities`| Cities |
| GET |`/api/locations/search`| Cities |
| GET |`/api/locations/{id}`| Location |
| GET |`/api/scenarios`| Scenarios |
| GET |`/api/scenarios/{id}`| Scenario |
| POST |`/api/scenarios/select`| Choose |
| GET |`/api/analytics/recovery`| Overview |
| GET |`/api/analytics/risk-trends`| Overview |
| GET |`/api/analytics/overview`| Overview |
| GET |`/api/resources/nearby`| Overview |
| GET |`/api/resources`| Overview |
| GET |`/api/map/resources`| Overview |
| GET |`/api/map/risk-zones`| Overview |
| GET |`/api/map/layers`| Overview |
| GET |`/api/warnings/active`| Overview |
| GET |`/api/warnings/assessment`| Overview |
| GET |`/api/risk/assessment`| Overview |
| GET |`/api/weather/forecast`| Overview |
| GET |`/api/weather/history`| Overview |
| GET |`/api/weather`| Overview |
| GET |`/api/analytics/export`| Export |
| POST |`/api/simulation/run`| Sim |
| POST |`/api/simulation/compare`| Compare |
| POST |`/api/routes/plan`| Plan |
| GET |`/api/agents`| Agents |
| GET |`/api/agents/{agent_id}/status`| Agent Info |
| GET |`/api/agents/{agent_id}`| Agent Info |
| POST |`/api/agents/{agent_id}/run`| Individual |
| GET |`/api/agents/{agent_id}/history`| History |
| POST |`/api/risk/personal`| Workflow |
| POST |`/api/workflows/run`| Workflow |
| POST |`/api/chat`| Chat |
| POST |`/api/vision/analyze`| Vision |
| GET |`/api/reports`| Many |
| POST |`/api/reports`| Submit |
| GET |`/api/analytics/reports`| Incidents |
| GET |`/api/map/incidents`| Incidents |
| GET |`/api/reports/public/nearby`| Incidents |
| GET |`/api/reports/{id}/image`| Image |
| PATCH |`/api/reports/{id}`| Edit Report |
| GET |`/api/reports/{id}`| One |
| GET |`/api/notifications`| Many |
| POST |`/api/notifications`| Reminder |
| GET |`/api/notifications/unread-count`| Count |
| POST |`/api/notifications/read-all`| Readall |
| PATCH |`/api/notifications/{id}/read`| Read |
| DELETE |`/api/notifications/{id}`| Remove |
| GET |`/api/notifications/{id}`| One |
| DELETE |`/api/chat/conversations/{id}`| Forget |
| GET |`/api/chat/conversations/{id}`| One |
| POST |`/api/emergency/request`| Emergency |
| GET |`/api/simulation/history`| Many |
| GET |`/api/simulation/{id}`| One |
| GET |`/api/chat/conversations`| Many |
| GET |`/api/workflows`| Many |
| GET |`/api/workflows/{id}`| One |
| GET |`/api/warnings/history`| Many |
| GET |`/api/warnings/history/{id}`| One |
| GET |`/api/emergency/requests`| Many |
| GET |`/api/emergency/requests/{id}`| One |
| GET |`/api/admin/dashboard`| Dashboard |
| GET |`/api/admin/users`| Users |
| GET |`/api/admin/reports`| Review List |
| GET |`/api/admin/audit-logs`| Audits |
| GET |`/api/admin/agent-logs`| Logs |
| GET |`/api/admin/approvals`| Approvals |
| PATCH |`/api/admin/users/{id}/role`| Authorize |
| POST |`/api/reports/{id}/verify`| Verify |
| PATCH |`/api/reports/{id}/status`| Verify |
| PATCH |`/api/admin/emergency/{id}`| Operator |
| GET |`/api/operator/requests`| Requests |
| POST |`/api/workflows/{id}/reject`| Decide |
| POST |`/api/workflows/{id}/approve`| Decide |
| POST |`/api/workflows/{id}/cancel`| Decide |
| POST |`/api/admin/alerts`| Alert |
| PATCH |`/api/admin/resources/{id}`| Resource |
| POST |`/api/simulation/experimental`| Ml |
| POST |`/api/nearest`| Nearest |
