# Gas Monitoring System

A fullstack gas monitoring application with React frontend, Node.js/Express backend, and PostgreSQL database.

## Prerequisites

- Node.js 18+
- PostgreSQL 14+
- npm or yarn

## Setup

### 1. Install dependencies

```bash
npm run install:all
```

### 2. Configure database

Create a PostgreSQL database:

```sql
CREATE DATABASE gas_monitoring;
```

Copy the environment file and update with your credentials:

```bash
cd server
cp .env.example .env
# Edit .env with your database credentials
```

### 3. Run migrations

```bash
npm run db:migrate
```

### 4. Start development servers

```bash
npm run dev
```

This starts both the backend (port 5000) and frontend (port 3000).

## API Endpoints

### Gas Readings
- `GET /api/gas/readings` - Get all readings (query: sensor_id, gas_type, limit)
- `POST /api/gas/readings` - Add new reading

### Sensors
- `GET /api/gas/sensors` - Get all sensors
- `POST /api/gas/sensors` - Add new sensor

### Alerts
- `GET /api/gas/alerts` - Get all alerts (query: acknowledged)
- `PATCH /api/gas/alerts/:id/acknowledge` - Acknowledge an alert

### Health
- `GET /api/health` - Health check

## Project Structure

```
gas_monitoring/
├── client/                 # React frontend
│   ├── public/
│   └── src/
│       ├── components/
│       ├── App.js
│       └── index.js
├── server/                 # Node.js backend
│   └── src/
│       ├── db/
│       ├── routes/
│       └── index.js
└── package.json
```
