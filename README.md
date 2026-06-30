# Login & Signup App

A full-stack authentication app with a React frontend and a Node.js/Express backend using JWT-based auth.

## Live Demo

- **Frontend:** https://login-signup-assessment-ten.vercel.app
- **Backend API:** https://login-signup-assessment.onrender.com

> Note: the backend is hosted on Render's free tier, so it may take 30–50 seconds to respond on the first request after a period of inactivity.

## Tech Stack

**Frontend:** React, React Router, plain CSS — deployed on Vercel
**Backend:** Node.js, Express, JWT, bcrypt — deployed on Render

## Features

- User signup with name, email, and password
- Password hashing with bcrypt
- JWT-based login and session persistence
- Protected dashboard route (requires valid token)
- Password strength meter on signup
- Clean, responsive UI

## Project Structure

```
.
├── frontend/                  # React app
│   ├── src/
│   │   ├── pages/             # Login, Signup, Dashboard
│   │   ├── components/        # Scene (background)
│   │   ├── api.js             # API calls to backend
│   │   └── App.js             # Routes
│   └── vercel.json
└── Login-signup-backend/      # Express API
    ├── Controller/Api.js      # Register/login/dashboard logic
    ├── Routes/UserRoutes.js   # /pages/* routes
    ├── Middleware/auth.js     # JWT verification
    └── index.js                # Server entry point
```

## Running Locally

### Backend

```bash
cd Login-signup-backend
npm install
cp .env.example .env   # set JWT_SECRET
npm run dev
```

Runs on `http://localhost:8888`.

### Frontend

```bash
cd frontend
npm install
cp .env.example .env   # set REACT_APP_API_URL=http://localhost:8888
npm start
```

Runs on `http://localhost:3000`.

## API Endpoints

| Method | Endpoint           | Description                  | Auth required |
|--------|---------------------|-------------------------------|----------------|
| POST   | `/pages/register`  | Create a new account          | No             |
| POST   | `/pages/login`     | Log in and receive a JWT      | No             |
| GET    | `/pages/dashboard` | Protected dashboard data      | Yes (Bearer token) |

## Deployment

### Backend (Render)

1. New Web Service → connect this repo
2. Root Directory: `Login-signup-backend`
3. Build Command: `npm install`
4. Start Command: `node index.js`
5. Environment Variable: `JWT_SECRET=<long random string>`

### Frontend (Vercel)

1. New Project → import this repo
2. Root Directory: `frontend`
3. Framework: Create React App (auto-detected)
4. Environment Variable: `REACT_APP_API_URL=<your Render backend URL>`

## Notes

- User data is stored in memory on the backend, so it resets whenever the service restarts (e.g. Render free-tier spin-down). For persistent storage, swap in a real database (MongoDB, PostgreSQL, etc.).
- CORS on the backend should be restricted to the deployed frontend origin in production rather than `origin: '*'`.
