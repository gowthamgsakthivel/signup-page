# UserLogin Client

This is the frontend client for the UserLogin project. It is built with React and communicates with the backend server.

## Features

- User registration and login forms
- Email verification and password reset flows
- Toast notifications for user feedback
- React Router for navigation
- Context API for global state management

## Getting Started

### 1. Install dependencies

```sh
npm install
```

### 2. Set up environment variables

Create a `.env` file in this folder. Example:

```
VITE_BACKEND_URL=http://localhost:4242
```

**Do not commit your real `.env` file.**  
Instead, share a `.env.example` file with placeholder values.

### 3. Run the client

```sh
npm run dev
```

## Folder Structure

- `src/components/` - Reusable React components (Navbar, Header, etc.)
- `src/pages/` - Page components (Home, Login, EmailVerify, etc.)
- `src/context/` - React Context for global state
- `src/assets/` - Static assets (images, templates)
- `src/App.jsx` - Main app component
- `src/main.jsx` - Entry point

## Notes

- Make sure the backend server is running and accessible at the URL specified in your `.env`.
- Update the backend URL in `.env` if your backend runs on a different host or port.