# API Health Monitor

A full-stack MERN application that monitors API endpoints for uptime and response time, with automated health checks every 60 seconds.

## Tech Stack

- **Backend**: Node.js, Express, MongoDB (Mongoose), node-cron, Axios
- **Frontend**: React (Vite), Chart.js, Axios, React Router

## Architecture

Clean layered architecture: `Routes → Controllers → Services → Repositories → Models`

```
api-health-monitor/
├── backend/
│   └── src/
│       ├── config/         # DB connection
│       ├── models/         # Mongoose schemas (Endpoint, Log)
│       ├── repositories/   # Data access layer
│       ├── services/       # Business logic + monitor service
│       ├── controllers/    # HTTP request handlers
│       ├── routes/         # Express routes with validation
│       ├── jobs/           # node-cron health check scheduler
│       ├── middlewares/    # Error handler, input validation
│       └── app.js
└── frontend/
    └── src/
        ├── api/            # Axios service layer
        ├── components/     # AddEndpointForm, EndpointCard, LogsModal, ResponseChart, StatsBar
        └── pages/          # Dashboard
```

## Setup

### Prerequisites

- Node.js 18+
- MongoDB running locally or a MongoDB Atlas URI

### 1. Install dependencies

```bash
npm run install:all
```

### 2. Configure environment

```bash
cp backend/.env.example backend/.env
# Edit backend/.env and set your MONGO_URI
```

### 3. Run development servers

Terminal 1 — Backend:

```bash
npm run dev:backend
```

Terminal 2 — Frontend:

```bash
npm run dev:frontend
```

Open [http://localhost:3000](http://localhost:3000)

## API Endpoints

| Method | Path                       | Description              |
| ------ | -------------------------- | ------------------------ |
| GET    | /api/endpoints             | List all endpoints       |
| POST   | /api/endpoints             | Add new endpoint         |
| PUT    | /api/endpoints/:id         | Update endpoint          |
| DELETE | /api/endpoints/:id         | Delete endpoint          |
| GET    | /api/endpoints/:id/logs    | Last 10 logs             |
| GET    | /api/endpoints/:id/history | Last 50 logs (for chart) |

## Features

- Add/remove API endpoints to monitor
- Automatic health checks every 60 seconds via cron job
- Immediate check on endpoint creation
- UP/DOWN status with response time tracking
- Response time chart (Chart.js)
- Last 10 logs per endpoint
- Auto-refresh dashboard every 30 seconds
- Stats bar: total, up, down, avg response time
