# IA06 – User Registration App

This repository contains a full-stack demo for the IA06 assignment featuring:

- **Backend:** NestJS + MongoDB API that handles user registration with hashed passwords.
- **Frontend:** React (Vite) single-page application styled with Tailwind CSS, using React Query and React Hook Form for UX friendly registration.

## Prerequisites

- Node.js 18+
- npm 9+
- Access to a MongoDB instance (Atlas or local `mongod`)

---

## Backend (NestJS)

```bash
cd backend
npm install
cp .env.example .env # adjust MongoDB credentials as needed
npm run start:dev
```

The HTTP API is served on `http://localhost:3000` by default.

### Available endpoints

- `POST /user/register`
  - Body: `{ "email": "user@example.com", "password": "12345678" }`
  - Responses:
    - `201 Created`: `{ message: string, data: { id, email, createdAt } }`
    - `409 Conflict` when email already exists
    - `400 Bad Request` for validation errors

- `GET /health` – simple health probe

---

## Frontend (React + Vite)

```bash
cd frontend
npm install
cp .env.example .env # ensure API base URL matches backend
npm run dev
```

The development server opens at `http://localhost:5173` and consumes the backend API via the `VITE_API_BASE_URL` environment variable.

### Key pages

- `/` – Home with navigation
- `/register` – Registration form with validation and API integration
- `/login` – Mock login screen demonstrating form validation and feedback

---

## Testing tips

- Start MongoDB locally using `mongod` or configure Atlas in `.env`.
- Use tools like Insomnia/Postman to verify the registration endpoint.
- Tailwind styles are generated automatically via Vite and PostCSS during development.

---

## Deployment notes

For deployment, host the NestJS API (e.g., Render, Railway, or Azure App Service) and the React frontend (e.g., Vercel or Netlify). Update `CLIENT_URL` in the backend `.env` to the deployed frontend origin and set `VITE_API_BASE_URL` in the frontend environment to the live API URL.
