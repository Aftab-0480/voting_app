# Voting App

A full-stack online voting application built with React.js, Node.js, Express.js, and MongoDB. It provides user authentication, role-based access control, candidate management, and a voting system where registered voters can cast their votes.

## Overview

The Voting App provides a platform for conducting online elections.

Users can register and log in as voters, while administrators are responsible for managing candidates. Authenticated voters can cast their votes, and the application provides vote-count information to display the election results.

The project follows a client-server architecture, with a React frontend communicating with a Node.js and Express backend through REST APIs.

## Features

- **User Authentication:** User registration and login using JWT.
- **Password Security:** Password hashing using bcrypt.
- **Role-Based Access Control:** Separate permissions for voters and administrators.
- **Candidate Management:** Administrators can add, update, and delete candidates.
- **Voting System:** Authenticated voters can vote for their preferred candidate.
- **One Vote Per User:** Prevents voters from casting multiple votes.
- **Admin Registration:** Secure administrator registration using a master key.
- **Voting Results:** Displays candidates along with their respective vote counts.

## Tech Stack

| Category | Technologies |
|---|---|
| Frontend | React.js, JavaScript, CSS |
| Backend | Node.js, Express.js |
| Database | MongoDB, Mongoose |
| Authentication | JSON Web Token (JWT) |
| Password Hashing | bcrypt |
| API Testing | Postman |
| Version Control | Git, GitHub |

## Application Screenshots

### Login and Signup

<!-- Add login and signup screenshots here -->

### Voter Dashboard

<!-- Add voter dashboard screenshot here -->

### Admin Dashboard

<!-- Add admin dashboard screenshot here -->

### Voting Results

<!-- Add voting results screenshot here -->

## How It Works

1. Users register and log in to the application.
2. The backend authenticates users and provides JWT tokens.
3. Administrators manage the candidates available for voting.
4. Registered voters can cast their votes.
5. The backend verifies that a voter has not already voted.
6. The application retrieves and displays the voting results.

## Project Architecture

The application follows a client-server architecture.

```text
                 User
                   |
                   v
            React Frontend
                   |
              REST APIs
                   |
                   v
            Express Backend
                   |
          JWT Authentication
                   |
                   v
               MongoDB
```

- **Frontend:** Provides the user interface for registration, login, candidate management, and voting.
- **Backend:** Handles API requests, authentication, authorization, candidate management, and voting operations.
- **Database:** Stores user information, candidate details, and voting records.

## Project Structure

```text
voting_app/
│
├── voting_app_backend/
│   ├── models/
│   │   ├── user.js
│   │   └── candidate.js
│   │
│   ├── routes/
│   │   ├── userRoutes.js
│   │   └── candidateRoutes.js
│   │
│   ├── db.js
│   ├── jwt.js
│   ├── server.js
│   ├── package.json
│   ├── package-lock.json
│   └── README.md
│
├── voting_app_frontend/
│   ├── public/
│   ├── src/
│   ├── package.json
│   ├── package-lock.json
│   └── README.md
│
└── README.md
```

## Getting Started

To run the project locally, you need to set up both the frontend and backend.

### 1. Clone the Repository

```bash
git clone https://github.com/Aftab-0480/voting_app.git
cd voting_app
```

### 2. Set Up the Backend

Navigate to the backend directory:

```bash
cd voting_app_backend
npm install
```

Configure the required environment variables in a `.env` file and follow the backend setup instructions.

### 3. Set Up the Frontend

Navigate to the frontend directory:

```bash
cd voting_app_frontend
npm install
```

Configure the frontend environment variables if required and follow the frontend setup instructions.

For detailed installation and configuration steps, refer to the documentation below.

## Documentation

- [Frontend Documentation](./voting_app_frontend/README.md)
- [Backend Documentation](./voting_app_backend/README.md)

## Author

**Aftab Alam**

- GitHub: [Aftab-0480](https://github.com/Aftab-0480)

---

If you find this project useful, feel free to explore the repository.
