# UserLogin Server

This is the backend server for the UserLogin project. It is built with Node.js, Express, and MongoDB.

## Features

- User registration and login with JWT authentication
- Email verification and password reset via OTP
- Secure password hashing
- Environment variable support via `.env`
- CORS enabled for frontend integration

## Getting Started

### 1. Install dependencies

```sh
npm install
```

### 2. Set up environment variables

Create a `.env` file in this folder. Example:

```
PORT=4242
MONGODB_URL=your_mongodb_connection_string
JWT_SECRET=your_jwt_secret
NODE_ENV=development
SMTP_USER=your_smtp_user
SMTP_PASS=your_smtp_pass
SENDER_EMAIL=your_sender_email
```

**Do not commit your real `.env` file.**  
Instead, share a `.env.example` file with placeholder values.

### 3. Run the server

```sh
npm run dev
```
or
```sh
node server.js
```

## Folder Structure

- `controllers/` - Route controllers (business logic)
- `routes/` - Express route definitions
- `models/` - Mongoose models
- `config/` - Configuration files (e.g., email templates, nodemailer)
- `middlewares/` - Custom middleware (e.g., authentication)
- `server.js` - Main entry point

## API Endpoints

- `POST /api/auth/register` - Register a new user
- `POST /api/auth/login` - Login
- `POST /api/auth/logout` - Logout
- `POST /api/auth/send-verify-otp` - Send email verification OTP
- `POST /api/auth/verify-account` - Verify account with OTP
- `GET /api/auth/is-auth` - Check authentication status
- `POST /api/auth/send-reset-otp` - Send password reset OTP
- `POST /api/auth/reset-password` - Reset