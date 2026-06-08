# Feedback System

A MERN-style interview project with JWT authentication, feedback submission, admin dashboard stats, and responsive React UI.

## Tech Stack

- Backend: Node.js, Express, MongoDB, Mongoose
- Auth: JWT, bcryptjs
- Email: Nodemailer
- Frontend: React + Vite
- API Client: Axios

## Project Structure

- `backend` - Express API
- `frontend` - React app

## Backend Setup

1. Copy `backend/.env.example` to `backend/.env`
2. Update MongoDB, JWT, and SMTP values
3. Start the server:

```bash
cd backend
npm install
npm run dev
```

## Frontend Setup

1. Copy `frontend/.env.example` to `frontend/.env`
2. Start the app:

```bash
cd frontend
npm install
npm run dev
```

PowerShell users should run commands on separate lines instead of using `&&`.

## API Endpoints

- `POST /api/users/register`
- `POST /api/users/login`
- `POST /api/feedbacks` (authenticated)
- `GET /api/feedbacks`
- `DELETE /api/feedbacks/:id` (owner or admin)
- `GET /api/admin/stats` (admin only)

## Notes

- Feedback intent is derived from the message using positive and negative keywords.
- Feedback entries store the submitting user in the `userTo` field as a MongoDB reference.
- Admin stats return total users, total feedbacks, positive, negative, and neutral counts.
- Confirmation emails are sent only when SMTP values are configured.
