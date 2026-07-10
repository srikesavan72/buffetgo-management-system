# Buffet Management System

A full-stack MERN (MongoDB, Express, React, Node.js) application for managing buffet services.

## Project Structure

```
buffet-management-system/
├── backend/
│   ├── src/
│   │   ├── config/      # Database configuration
│   │   ├── controllers/ # Request handlers
│   │   ├── middleware/  # Auth & error middleware
│   │   ├── models/      # Mongoose schemas
│   │   └── routes/      # API endpoints
│   ├── .env             # Environment variables
│   ├── server.js        # Entry point
│   └── package.json
└── frontend/
    ├── src/
    │   ├── api/         # API services (Axios)
    │   ├── components/  # UI components
    │   ├── context/     # Auth state context
    │   ├── hooks/       # Custom hooks
    │   └── pages/       # Page views
    ├── package.json
    └── vite.config.js
```

## Setup Instructions

### Backend Setup
1. Navigate to the `backend` directory:
   ```bash
   cd backend
   ```
2. Install dependencies:
   ```bash
   npm install
   ```
3. Configure your `.env` file with your MongoDB URI and JWT Secret.
4. Start the development server:
   ```bash
   npm run dev
   ```
   *(Note: Add `"dev": "nodemon server.js"` to your package.json scripts if using nodemon)*

### Frontend Setup
1. Navigate to the `frontend` directory:
   ```bash
   cd frontend
   ```
2. Install dependencies:
   ```bash
   npm install
   ```
3. Start the Vite development server:
   ```bash
   npm run dev
   ```

## Authentication Structure
The system is pre-configured with a JWT-based authentication skeleton:
- `backend/src/models/User.js`: User schema with password hashing.
- `backend/src/middleware/auth.js`: Middleware to protect routes.
- `backend/src/routes/authRoutes.js`: Auth route definitions.
