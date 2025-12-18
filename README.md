# UserLogin - Full Stack Authentication Application

A complete user authentication system with email verification and password reset functionality. This project consists of a React-based frontend client and a Node.js/Express backend server.

## Project Overview

**UserLogin** is a modern web application that provides:
- User registration and login authentication
- Email verification via OTP
- Secure password reset functionality
- JWT-based session management
- Real-time user feedback with toast notifications

## Project Structure

```
userlogin/
├── client/              # React frontend application
│   ├── src/
│   │   ├── components/  # Reusable React components
│   │   ├── pages/       # Page components
│   │   ├── context/     # React Context for state management
│   │   └── assets/      # Static files and templates
│   └── package.json
├── server/              # Node.js backend application
│   ├── controllers/     # Route controllers (business logic)
│   ├── models/          # MongoDB schemas
│   ├── routes/          # API routes
│   ├── config/          # Configuration files
│   └── package.json
└── README.md            # This file
```

## Tech Stack

### Frontend (Client)
- **React** - UI library
- **Vite** - Build tool and dev server
- **React Router** - Client-side routing
- **Context API** - Global state management
- **ESLint** - Code linting

### Backend (Server)
- **Node.js** - JavaScript runtime
- **Express** - Web framework
- **MongoDB** - Database
- **JWT** - Authentication
- **Nodemailer** - Email service

## Getting Started

### Prerequisites
- Node.js (v14 or higher)
- npm or yarn
- MongoDB database
- SMTP credentials for email service

### Quick Setup

#### 1. Clone the repository
```sh
git clone <repository-url>
cd userlogin
```

#### 2. Set up the Backend Server

```sh
cd server
npm install
```

Create a `.env` file in the `server` folder:
```
PORT=4242
MONGODB_URL=your_mongodb_connection_string
JWT_SECRET=your_jwt_secret
NODE_ENV=development
SMTP_USER=your_smtp_user
SMTP_PASS=your_smtp_pass
SENDER_EMAIL=your_sender_email
```

Start the server:
```sh
npm run dev
```

The server will run on `http://localhost:4242`

#### 3. Set up the Frontend Client

```sh
cd client
npm install
```

Create a `.env` file in the `client` folder:
```
VITE_BACKEND_URL=http://localhost:4242
```

Start the development server:
```sh
npm run dev
```

The client will typically run on `http://localhost:5173`

## API Endpoints

### Authentication Routes
- `POST /api/auth/register` - User registration
- `POST /api/auth/login` - User login
- `POST /api/auth/logout` - User logout
- `POST /api/auth/send-verify-otp` - Send email verification OTP
- `POST /api/auth/verify-email` - Verify email with OTP
- `POST /api/auth/send-reset-otp` - Send password reset OTP
- `POST /api/auth/reset-password` - Reset password with OTP

### User Routes
- `GET /api/user/data` - Get user profile data

## Features

### Authentication
- Secure password hashing using bcrypt
- JWT-based authentication
- Protected routes with authentication middleware
- Email verification before account activation

### Email Service
- OTP-based email verification
- Password reset via email
- Customizable email templates
- SMTP integration via Nodemailer

### Frontend
- Responsive design
- Real-time form validation
- Toast notifications for user feedback
- Protected routes for authenticated users
- Clean and intuitive UI

## Environment Variables

### Server (.env)
| Variable | Description |
|----------|-------------|
| `PORT` | Server port (default: 4242) |
| `MONGODB_URL` | MongoDB connection string |
| `JWT_SECRET` | Secret key for JWT signing |
| `NODE_ENV` | Environment (development/production) |
| `SMTP_USER` | SMTP username for email service |
| `SMTP_PASS` | SMTP password for email service |
| `SENDER_EMAIL` | Email address to send from |

### Client (.env)
| Variable | Description |
| `VITE_BACKEND_URL` | Backend server URL |

## Development

### Running Both Services
For development, open two terminal windows:

**Terminal 1 - Backend:**
```sh
cd server
npm run dev
```

**Terminal 2 - Frontend:**
```sh
cd client
npm run dev
```

### Available Scripts

**Backend:**
- `npm start` - Run server in production mode
- `npm run dev` - Run server in development mode with auto-reload

**Frontend:**
- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build
- `npm run lint` - Run ESLint

## Deployment

### Server
1. Set `NODE_ENV=production` in `.env`
2. Deploy to a hosting service (Heroku, Railway, etc.)
3. Ensure MongoDB is accessible from the deployment environment
4. Configure SMTP credentials

### Client
1. Build the project: `npm run build`
2. Deploy the `dist/` folder to a static hosting service (Vercel, Netlify, etc.)
3. Update `VITE_BACKEND_URL` to point to your deployed backend

## Security Notes

- Never commit `.env` files to version control
- Keep JWT secrets and SMTP credentials secure
- Use HTTPS in production
- Validate all user inputs on both frontend and backend
- Use strong passwords for MongoDB and email accounts
- Implement rate limiting on authentication endpoints

## Troubleshooting

### Backend Issues
- Ensure MongoDB is running and accessible
- Check that `MONGODB_URL` is correct
- Verify SMTP credentials are valid
- Check port 4242 is not in use

### Frontend Issues
- Ensure `VITE_BACKEND_URL` points to the correct server
- Clear browser cache and cookies
- Check browser console for errors
- Verify backend is running and accessible

### Connection Issues
- Ensure both services are running
- Check CORS is properly configured
- Verify network connectivity
- Check firewall settings

## Contributing

1. Create a feature branch (`git checkout -b feature/amazing-feature`)
2. Commit your changes (`git commit -m 'Add amazing feature'`)
3. Push to the branch (`git push origin feature/amazing-feature`)
4. Open a Pull Request

## License

This project is open source and available under the MIT License.

## Support

For detailed information about each part of the project, see:
- [Client README](./client/README.md) - Frontend documentation
- [Server README](./server/README.md) - Backend documentation

## Project Links

- Frontend Repository: `./client/`
- Backend Repository: `./server/`

---

**Happy coding!** 🚀
