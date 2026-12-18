# Node.js Authentication System

A backend authentication system built using Node.js, Express.js, MongoDB, and JWT. This project demonstrates user registration, secure password hashing, login, authentication, and role-based authorization.

## Features

- User registration and login
- Password hashing using bcrypt
- Password verification
- JWT-based authentication
- Protected routes
- Role-based authorization (User and Admin)
- Environment variable configuration
- MongoDB database integration

## Technologies Used

- Node.js
- Express.js
- MongoDB
- Mongoose
- bcryptjs
- JSON Web Token (JWT)
- dotenv

## Project Structure

```text
mongodb-practice/
│
├── middleware/
│   ├── authMiddleware.js
│   └── roleMiddleware.js
│
├── models/
│   └── User.js
│
├── routes/
│   └── auth.js
│
├── .env
├── .gitignore
├── package.json
├── package-lock.json
├── server.js
└── README.md
```

## Installation and Setup

### 1. Clone the repository

```bash
git clone https://github.com/MOUNIKA84251/mongodb-practice.git
```

### 2. Navigate to the project folder

```bash
cd mongodb-practice
```

### 3. Install dependencies

```bash
npm install
```

### 4. Configure environment variables

Create a `.env` file in the root directory.

Add:

```env
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_secret_key
```

Replace the placeholder values with your own credentials.

### 5. Start the server

```bash
node server.js
```

Server runs at:

`http://localhost:3000`

## API Endpoints

| Method | Endpoint | Description |
|---|---|---|
| POST | `/api/auth/register` | Register a new user |
| POST | `/api/auth/login` | Login and generate JWT |
| GET | `/api/auth/profile` | Access protected user profile |
| GET | `/api/auth/admin` | Access admin-only route |

## Authentication

The application uses JSON Web Tokens (JWT).

After successful login, the server generates a token. Include it in the Authorization header when accessing protected routes:

```text
Authorization: Bearer YOUR_JWT_TOKEN
```

## Role-Based Authorization

The application supports two roles:

- **User:** Can access authenticated user routes.
- **Admin:** Can access admin-only routes.

The admin route checks the user's role before granting access.

## Security

- Passwords are hashed using bcrypt.
- JWT tokens are used for authentication.
- Sensitive credentials are stored in environment variables.
- `.env` and `node_modules` are excluded using `.gitignore`.

## Author

**Mounika**

GitHub: [MOUNIKA84251](https://github.com/MOUNIKA84251)

