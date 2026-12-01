
# Secure Connect and Communication Platform

A secure REST API and real-time communication platform developed using Node.js, Express.js, MongoDB, JWT, bcrypt and Socket.IO.

## Student Details

- **Name:** Sameer Ansari
- **Roll Number:** 2501010107
- **Course:** B.Tech CSE

## Project Overview

Secure Connect is a secure communication platform that provides user authentication, protected notes management, role-based access control and real-time messaging.

The application uses JWT for authentication, bcrypt for password hashing and MongoDB for storing user and notes data.

## Features

- User registration and login
- Secure password hashing using bcrypt
- JWT-based authentication
- Protected API routes
- Notes CRUD operations (Create, Read, Update and Delete)
- User-specific notes access
- Role-Based Access Control (RBAC)
- Admin dashboard protection
- Real-time chat using Socket.IO
- Event-driven programming using Node.js EventEmitter
- MongoDB database integration

## Technologies Used

- Node.js
- Express.js
- MongoDB
- JSON Web Token (JWT)
- bcrypt
- Socket.IO
- dotenv
- JavaScript

## Project Structure

```text
Secure-connect-platform/
│
├── config/
│   └── database.js
│
├── middleware/
│   ├── authMiddleware.js
│   └── adminMiddleware.js
│
├── routes/
│   ├── auth.js
│   ├── notes.js
│   └── admin.js
│
├── socket/
│   └── chat.js
│
├── utils/
│   └── eventEmitter.js
│
├── server.js
├── chat-test.js
├── package.json
├── package-lock.json
├── .gitignore
└── README.md
```

## Installation and Setup

### 1. Install Dependencies

```bash
npm install
```

### 2. Configure Environment Variables

Create a `.env` file in the project root.

```env
PORT=5001
JWT_SECRET=your_private_secret_key
MONGO_URI=mongodb://127.0.0.1:27017/secure_connect
```

Keep your `.env` file private. Never upload it to GitHub.

### 3. Start MongoDB

Make sure the MongoDB service is running locally.

### 4. Start the Server

```bash
node server.js
```

The application runs at:

```text
http://localhost:5001
```

## API Endpoints

### Authentication

| Method | Endpoint | Description |
|---|---|---|
| POST | /api/auth/signup | Register a new user |
| POST | /api/auth/login | Login and receive JWT |

### Notes Management

All Notes routes require JWT authentication.

Request header:

```text
Authorization: Bearer <JWT_TOKEN>
```

| Method | Endpoint | Description |
|---|---|---|
| POST | /api/notes | Create a note |
| GET | /api/notes | Get user's notes |
| PUT | /api/notes/:id | Update a note |
| DELETE | /api/notes/:id | Delete a note |

### Admin Dashboard

| Method | Endpoint | Description |
|---|---|---|
| GET | /api/admin/dashboard | Access admin dashboard |

Only users with the admin role can access the admin dashboard. Regular users receive a 403 Forbidden response.

## Real-Time Communication

Socket.IO is used to provide real-time messaging.

Main events:

- `joinRoom` – Allows a user to join a chat room.
- `chatMessage` – Sends and receives messages in a chat room.

Socket connections are authenticated using JWT.

## EventEmitter

Node.js EventEmitter is used to handle note creation events.

Whenever a note is successfully created, the application emits the `noteCreated` event and displays the note title and user ID in the server terminal.

## Testing

The following features were tested successfully:

- User signup and login
- JWT authentication
- Unauthorized access protection
- Notes creation, reading, updating and deletion
- Admin access restriction (403 Forbidden)
- EventEmitter note creation event
- Socket.IO real-time message delivery between two authenticated clients

## Security Features

- Passwords are hashed using bcrypt.
- JWT tokens protect private routes.
- Notes are accessible only to their respective owners.
- Admin routes use role-based authorization.
- Environment variables are used to protect sensitive configuration.

## Conclusion

The Secure Connect and Communication Platform demonstrates secure backend development, REST API design, database management, authentication, authorization, event-driven programming and real-time communication using modern Node.js technologies.

---

**Developed by:** Sameer Ansari  
**Roll Number:** 2501010107  
**K.R. Mangalam University**
