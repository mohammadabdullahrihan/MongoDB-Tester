# MongoDB Tester

A production-ready web app to test MongoDB connection strings, seed demo data, and run basic CRUD operations against a `demo_users` collection.

**Stack:** Node.js + Express + MongoDB native driver (backend) · React + Vite + Tailwind CSS (frontend)

## Features

- **Connection tester** — validate any `mongodb://` or `mongodb+srv://` URI
- **Demo data creator** — inserts 3 sample users into `mongodb_tester.demo_users`
- **CRUD tester panel** — list, insert, update, delete, and run custom JSON filters
- **Live status badge** — Connected / Disconnected with current database name
- Connection strings are stored **in server memory only** (not written to disk)

## Prerequisites

- [Node.js](https://nodejs.org/) 18+
- A running MongoDB instance (local, Docker, or [MongoDB Atlas](https://www.mongodb.com/atlas))

## Quick start

```bash
# 1. Install all dependencies (root + server + client)
npm run install:all

# 2. Copy environment example (optional — defaults work for dev)
cp .env.example server/.env

# 3. Start backend (port 3001) and frontend (port 5173) together
npm run dev
```

Open **http://localhost:5173** in your browser.

The Vite dev server proxies `/api/*` requests to the Express backend on port 3001.

## Scripts

| Command | Description |
|---------|-------------|
| `npm run install:all` | Install root, server, and client dependencies |
| `npm run dev` | Run API + React dev servers concurrently |
| `npm run build` | Build the React app to `client/dist` |
| `npm start` | Run production API (serves built frontend if present) |

## Environment variables

Create `server/.env` from `.env.example`:

```env
PORT=3001
```

Optional client override (only if not using the Vite proxy):

```env
VITE_API_URL=http://localhost:3001
```

## API endpoints

| Method | Path | Description |
|--------|------|-------------|
| `GET` | `/api/status` | Connection status and database name |
| `POST` | `/api/test-connection` | `{ connectionString }` — connect and ping |
| `POST` | `/api/disconnect` | Close active connection |
| `POST` | `/api/create-demo-data` | Seed `demo_users` with 3 documents |
| `GET` | `/api/documents` | List all documents in `demo_users` |
| `POST` | `/api/insert` | `{ name, email, age }` |
| `PUT` | `/api/update` | `{ email, name?, age? }` |
| `DELETE` | `/api/delete` | `{ email }` |
| `POST` | `/api/query` | `{ filter }` — JSON string or object |

## Project structure

```
mongodb-tester/
├── package.json          # Root scripts (concurrently)
├── README.md
├── .env.example
├── server/
│   ├── index.js          # Express app
│   ├── lib/connection.js # In-memory MongoClient
│   └── routes/api.js     # API routes
└── client/
    ├── src/
    │   ├── App.jsx
    │   ├── api/client.js
    │   └── components/
    └── vite.config.js    # Dev proxy → :3001
```

## Production build

```bash
npm run install:all
npm run build
PORT=3001 npm start
```

Visit **http://localhost:3001** — Express serves the built React app and API from one port.

## Security note

This tool is intended for **local development and testing**. Do not expose it publicly without authentication. Connection strings are held in server RAM and cleared on disconnect or server restart.

## License

MIT
