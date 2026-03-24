# Real-Time APM Integration TODO

## Plan Steps:

- [x] Create server/src/middleware/monitor.js
- [x] Update server/src/server.js (import + app.use)
- [x] Update dashboardPage.jsx (apm state + socket listener)
- [x] Test: cd server && npm start; make API calls; verify APM updates
- [x] Verify live latency/RPM in dashboard

✅ APM Real-Time Integration Complete!

**Changes:**

- Backend: monitor.js middleware tracks latency/RPM per request, emits 'apm-update' via Socket.io (port 5001).
- Frontend: dashboardPage.jsx listens, updates APMWidget live.
- Start server (`cd server && npm start`), refresh dashboard, interact (login/API calls) to see updates.
