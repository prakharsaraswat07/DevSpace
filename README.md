# DevHub — MERN GitHub Clone (College Project)

A working GitHub-inspired project built with MongoDB, Express, React and Node.js.

## Features
- Register/login with bcrypt password hashing and JWT authentication
- Protected dashboard and profile
- Create, edit, delete, star/unstar repositories
- Public/private repository visibility
- Repository details and README display
- Create, view, update and delete repository issues
- Search repositories by name/description
- Responsive dark interface

> This is an educational GitHub-inspired MVP, not a replacement for Git/GitHub. It stores repository metadata and README content in MongoDB; it does not implement Git object storage, cloning, commits or real pull-request merging.

## Requirements
- Node.js 18+
- MongoDB Community Server or MongoDB Atlas

## Setup

### 1. Backend
```bash
cd backend
cp .env.example .env
# Set MONGO_URI and JWT_SECRET in .env
npm install
npm run dev
```
Backend runs at `http://localhost:5000`.

### 2. Frontend (new terminal)
```bash
cd frontend
npm install
npm run dev
```
Open the Vite URL, normally `http://localhost:5173`.

## Environment variables
See `backend/.env.example`.

## Suggested demo flow
1. Register two accounts in separate browsers.
2. Create a public repository from the dashboard.
3. Open it and create an issue.
4. Star another user's public repository.
5. Edit your profile and repository README.

## API overview
- `POST /api/auth/register`, `POST /api/auth/login`, `GET /api/auth/me`
- `GET /api/users/:username`
- `GET /api/repos`, `POST /api/repos`
- `GET /api/repos/:owner/:name`, `PUT /api/repos/:id`, `DELETE /api/repos/:id`
- `POST /api/repos/:id/star`, `GET /api/repos/:id/issues`
- `POST /api/repos/:id/issues`, `PATCH /api/issues/:id`, `DELETE /api/issues/:id`

All write operations require `Authorization: Bearer <token>`.

## Notes
- Never commit your real `.env` file.
- `.env.example` is safe to commit.
- For production, add rate limiting, email verification, refresh-token rotation, file scanning and stronger validation.
