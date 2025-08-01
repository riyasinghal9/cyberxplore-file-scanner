# CyberXplore Developer Challenge 🚀

A secure file upload + malware scanning system with real-time dashboard and async processing.

## 🔧 Tech Stack
- **Backend**: Node.js, Express, MongoDB, TypeScript
- **Queue**: In-memory (simulated RabbitMQ)
- **Worker**: Async scanner (Node)
- **Frontend**: React + TypeScript

---

## 📂 Features

- Upload `.pdf`, `.docx`, `.jpg`, `.png` files (max 5MB)
- Store metadata in MongoDB
- Simulate malware scanning (scan keywords like `rm -rf`, `eval`, `bitcoin`)
- Display scan results on auto-refreshing dashboard
- Visual status: 🟢 Clean | 🔴 Infected | 🟡 Pending

---

## 🛠 Setup

### Backend

```bash
cd backend
npm install
cp ../.env.example .env
npx ts-node index.ts
