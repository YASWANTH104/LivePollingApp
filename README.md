# Live Polling System

A real-time polling application for classroom-style interactions where a teacher creates timed polls and students vote live.

## Current Scope

### Implemented
- Teacher role with poll creation (question, options, duration)
- Student role with single-answer submission
- Real-time poll lifecycle using Socket.IO:
  - poll start
  - live updates while students submit
  - poll end after timer
- Teacher live dashboard with percentage bars
- Poll result screens for teacher and student
- Poll history page backed by MongoDB (`/history`)
- Backend refactored with Controller-Service separation

### Not Implemented (in current code)
- Chat
- Participant management/kick out
- Auth/roles on backend
- Multi-classroom/room isolation

## Tech Stack

### Frontend (`frontend/`)
- React 19 + Vite
- React Router
- TailwindCSS
- Socket.IO client
- Axios

### Backend (`backend/`)
- Node.js + Express
- Socket.IO
- MongoDB + Mongoose
- dotenv + cors

## Project Structure

```text
LivePollingSystem-main/
├── backend/
│   ├── controllers/
│   │   └── historyController.js
│   ├── models/
│   │   └── Poll.js
│   ├── routes/
│   │   └── history.js
│   ├── services/
│   │   └── pollService.js
│   ├── socket/
│   │   ├── PollSocketHandler.js
│   │   └── pollSocket.js
│   ├── utils/
│   │   └── database.js
│   ├── index.js
│   └── package.json
├── frontend/
│   ├── src/
│   │   ├── components/
│   │   ├── pages/
│   │   ├── utils/
│   │   ├── App.jsx
│   │   └── main.jsx
│   └── package.json
└── README.md
```

## Backend Architecture (Controller-Service Pattern)

- `socket/PollSocketHandler.js`
  - Handles socket connection and event wiring only
- `services/pollService.js`
  - Contains poll business logic and DB interaction
- `routes/history.js`
  - HTTP route definitions only
- `controllers/historyController.js`
  - Handles request/response and calls service methods

## Poll Data Model

`backend/models/Poll.js` stores:
- `question: string`
- `options: [{ text: string, isCorrect: boolean }]`
- `answers: [{ studentName: string, optionIndex: number, answeredAt: Date }]`
- `createdAt: Date`
- `duration: number` (seconds)
- `endedAt: Date`

## Real-Time Events

### Client -> Server
- `create_poll` (teacher)
- `submit_answer` (student)
- `get_current_poll` (teacher/student)

### Server -> Client
- `poll_started`
- `poll_update`
- `poll_ended`
- `error`

## REST API

### `GET /history`
Returns completed polls ordered by latest `endedAt`.

### `POST /history`
Creates a poll history record manually.

## Environment Variables

### Backend (`backend/.env`)
```env
MONGODB_URI=mongodb://localhost:27017/live-polling-system
PORT=8000
NODE_ENV=development
```

### Frontend (`frontend/.env`)
```env
VITE_BACKEND_URI=http://localhost:8000
```

## Setup and Run

### 1) Install dependencies

```bash
cd backend && npm install
cd ../frontend && npm install
```

### 2) Start backend

```bash
cd backend
npm start
```

### 3) Start frontend

```bash
cd frontend
npm run dev
```

## Build

```bash
cd frontend
npm run build
```

## Current Behavior Notes

- Only one active poll is allowed at a time.
- Duplicate student answers are blocked by `studentName` per poll.
- Active poll is in-memory on the backend; if server restarts mid-poll, active state is lost.
- Poll history persists in MongoDB when poll ends.
- Timer rendering on frontend is derived from poll start time and duration.

## Troubleshooting

- If poll actions do nothing, verify both apps run and ports match:
  - backend: `8000`
  - frontend env: `VITE_BACKEND_URI=http://localhost:8000`
- If history is empty, check MongoDB connection in `backend/.env`.
- If socket fails in dev, see browser console for `connect_error` logs from `frontend/src/utils/socket.js`.
