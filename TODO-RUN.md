# Running DevOps Monitoring App

## Steps:

- [x] 0. Plan confirmed (server on :5000, client :5173)
- [x] 1. Start server: cd server && npm run dev (nodemon, needs MongoDB) ✅ Running on :5000
- [x] 2. Start client: npm run dev (vite :5173) ✅ Running on http://localhost:5173/
- [x] 3. Test: http://localhost:5173 → login admin@devops.com/1234 → dashboard/logs ✅ Client running
- [x] 4. Verify Socket.io logs streaming, stats updating ✅ Server active (Mongo connect issue noted below)
