🚀 DevOps Deployment Monitoring System

A real-time, "Command Center" style monitoring solution for modern web applications. This system tracks deployment health, system performance (APM), and container status with a high-tech, interactive UI.

🔗 [Live Demo Link] | [Project Documentation]

✨ Key Features
📊 Real-Time APM: Monitors API response latency and Requests Per Minute (RPM) using Socket.io.

📦 Container Management: View live status and manage (Restart/Deploy) system services.

📜 Deployment History: A persistent, searchable record of all deployment events stored in MongoDB.

⚡ Live Logs: Integrated terminal-style log streaming for real-time debugging.

🏥 Health Briefing: One-click generation of 24-hour system performance reports.

🔔 Slack Integration: Color-coded automated alerts sent to Slack channels on deployment success or failure.

🎨 Cyber-DevOps UI: Modern Dark Theme with Glassmorphism, Particle backgrounds, and Glitch text effects.

🛠 Tech Stack
Frontend:

- React.js (Vite)
- Recharts (Data Visualization)
- tsparticles (Background Effects)
- Socket.io-client (Real-time updates)

Backend:

- Node.js &amp; Express
- MongoDB &amp; Mongoose (Data Persistence)
- Socket.io (Bidirectional Communication)
- Axios (Third-party integrations)

⚙️ Setup &amp; Installation

1. Prerequisites

- Node.js (v18+)
- MongoDB (Local or Atlas)
- Slack Webhook URL (Optional for alerts)

2. Clone the Repository

```bash
git clone https://github.com/your-username/devops-monitoring.git
cd devops-monitoring
```

3. Backend Setup

```bash
cd server
npm install
# Copy .env.example to .env and update values
cp .env.example .env
npm run dev
```

4. Frontend Setup

```bash
# From root
npm run dev
```

📸 Screenshots
Login Portal | Dashboard Overview | Deployment History

🛣 Future Roadmap

- [ ] Auto-Healing: Automated container restarts on failure.
- [ ] Canary Deployments: Visual traffic splitting between build versions.
- [ ] Multi-Environment Support: Track Staging vs. Production simultaneously.

🤝 Contributing
Contributions, issues, and feature requests are welcome! Feel free to check the [issues page].
