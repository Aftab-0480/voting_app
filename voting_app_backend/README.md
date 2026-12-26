# Voting App – Backend

A RESTful backend for an online voting application built with **Node.js, Express.js, and MongoDB**. It provides user authentication, role-based access control, candidate management, and voting functionality.

## Features

- **User Authentication:** User signup and login using JWT authentication.
- **Password Security:** Passwords are hashed using bcrypt before being stored in the database.
- **Role-Based Access Control:** Supports two roles: `voter` and `admin`.
- **Admin Management:** Secure admin registration using a master key stored in environment variables.
- **Candidate Management:** Admins can add, update, and delete candidates.
- **Voting System:**
  - Authenticated voters can vote for a candidate.
  - Each voter can vote only once.
  - Admin accounts are not allowed to vote.
- **Vote Count:** Retrieve candidates along with their vote counts, sorted by votes.

## Tech Stack

- **Runtime:** Node.js
- **Backend Framework:** Express.js
- **Database:** MongoDB
- **ODM:** Mongoose
- **Authentication:** JSON Web Token (JWT)
- **Password Hashing:** bcrypt
- **Other Tools:** dotenv, cors, Postman

## Project Structure

```text
voting_app_backend/
│
├── models/
│   ├── user.js
│   └── candidate.js
│
├── routes/
│   ├── userRoutes.js
│   └── candidateRoutes.js
│
├── db.js
├── jwt.js
├── server.js
├── package.json
├── package-lock.json
└── .gitignore
```

## Installation and Setup

### 1. Clone the Repository

```bash
git clone <YOUR_BACKEND_REPOSITORY_URL>
```

Navigate into the project directory:

```bash
cd voting_app_backend
```

### 2. Install Dependencies

```bash
npm install
```

### 3. Configure Environment Variables

Create a `.env` file in the root directory:

```env
PORT=3000
MONGODB_URL=your_mongodb_connection_string
JWT_SECRET=your_jwt_secret
ADMIN_SECRET_KEY=your_admin_master_key
```

Replace the placeholder values with your own configuration.

**Important:** Never commit your `.env` file or expose your secrets publicly.

### 4. Start the Server

```bash
node server.js
```

The backend will run at:

```text
http://localhost:3000
```

## API Documentation

All endpoints are prefixed with the following base URL:

```text
http://localhost:3000
```

### 1. User Authentication

| Method | Endpoint | Description |
|---|---|---|
| POST | `/user/signup` | Register a new voter |
| POST | `/user/login` | Login and receive a JWT token |

#### User Signup

**Endpoint:**

```http
POST /user/signup
```

**Request Body:**

```json
{
  "name": "Test User",
  "age": 21,
  "email": "test@example.com",
  "mobile": "9876543210",
  "address": "Test Address",
  "aadharCardNumber": "123456789012",
  "password": "your_password"
}
```

New registrations are assigned the `voter` role by the backend.

#### User Login

**Endpoint:**

```http
POST /user/login
```

**Request Body:**

```json
{
  "aadharCardNumber": "123456789012",
  "password": "your_password"
}
```

On successful authentication, the server returns a JWT token.

Use this token to access protected endpoints.

### 2. User Profile

| Method | Endpoint | Description |
|---|---|---|
| GET | `/user/profile` | Retrieve the logged-in user's profile |
| PUT | `/user/profile/password` | Update the user's password |

Both endpoints require JWT authentication.

**Authorization Header:**

```http
Authorization: Bearer <YOUR_JWT_TOKEN>
```

#### Update Password

**Endpoint:**

```http
PUT /user/profile/password
```

**Request Body:**

```json
{
  "currentPassword": "old_password",
  "newPassword": "new_password"
}
```

The current password is verified before updating the password.

### 3. Candidate Management

Only authenticated administrators can manage candidates.

| Method | Endpoint | Description |
|---|---|---|
| POST | `/candidate` | Add a new candidate |
| PUT | `/candidate/:candidateID` | Update candidate details |
| DELETE | `/candidate/:candidateID` | Delete a candidate |

All three endpoints require an admin JWT token.

#### Add Candidate

**Endpoint:**

```http
POST /candidate
```

**Request Body:**

```json
{
  "name": "Candidate One",
  "party": "Party One",
  "age": 35
}
```

#### Update Candidate

**Endpoint:**

```http
PUT /candidate/:candidateID
```

**Request Body:**

```json
{
  "name": "Updated Candidate",
  "party": "Updated Party",
  "age": 40
}
```

You can provide the fields that need to be updated.

#### Delete Candidate

**Endpoint:**

```http
DELETE /candidate/:candidateID
```

Replace `:candidateID` with the candidate's MongoDB document ID.

### 4. Voting

| Method | Endpoint | Description |
|---|---|---|
| POST | `/candidate/vote/:candidateID` | Cast a vote for a candidate |
| GET | `/candidate/vote/count` | Retrieve candidate vote counts |

#### Cast Vote

**Endpoint:**

```http
POST /candidate/vote/:candidateID
```

**Authorization Header:**

```http
Authorization: Bearer <VOTER_JWT_TOKEN>
```

No request body is required.

The backend checks that:
- The candidate exists.
- The user exists.
- The user has not already voted.
- The user is not an administrator.

After validation, the vote is recorded and the user's `isVoted` status is updated.

#### Get Vote Count

**Endpoint:**

```http
GET /candidate/vote/count
```

No authentication is required for this endpoint.

Example response:

```json
[
  {
    "_id": "candidate_id_1",
    "name": "Candidate One",
    "party": "Party One",
    "count": 10
  },
  {
    "_id": "candidate_id_2",
    "name": "Candidate Two",
    "party": "Party Two",
    "count": 7
  }
]
```

Candidates are returned in descending order of their vote counts.

### 5. Secure Admin Registration

Admin registration is available through a protected endpoint intended for use with Postman.

**Endpoint:**

```http
POST /candidate/signup-admin-secure-postman
```

**Required Header:**

```http
x-admin-master-key: <YOUR_ADMIN_SECRET_KEY>
```

The value must match `ADMIN_SECRET_KEY` configured in your `.env` file.

**Request Body:**

```json
{
  "name": "Admin User",
  "age": 30,
  "email": "admin@example.com",
  "mobile": "9876543210",
  "address": "Admin Address",
  "aadharCardNumber": "987654321012",
  "password": "admin_password"
}
```

The backend assigns the `admin` role to the newly registered account.

**Note:** Keep the master key private. Do not expose it in frontend code or public repositories.

## Authentication and Authorization

The application uses JWT-based authentication.

1. A user registers or logs in.
2. The backend verifies the credentials.
3. A JWT token is generated and returned.
4. The client sends the token in the `Authorization` header.
5. JWT middleware verifies the token and attaches the decoded user information to the request.
6. Admin-only routes additionally check the user's role before allowing access.

## Testing

The API endpoints can be tested using **Postman**.

The following scenarios have been tested during development:

- User signup and login.
- JWT authentication and profile retrieval.
- Password update.
- Admin login and role verification.
- Adding, updating, and deleting candidates.
- Casting votes.
- Retrieving vote counts.
- Preventing duplicate voting.
- Preventing voters from accessing admin-only candidate management routes.

## Error Handling

The API uses appropriate HTTP status codes for common situations:

| Status Code | Meaning |
|---|---|
| 200 | Request successful |
| 201 | Resource created successfully |
| 400 | Invalid request or voting restriction |
| 401 | Authentication or master-key failure |
| 403 | Insufficient permissions |
| 404 | Resource not found |
| 409 | Duplicate registration |
| 500 | Internal server error |

## Future Improvements

- Add automated API tests.
- Improve validation and error handling.
- Make vote recording more reliable under concurrent requests.
- Add frontend integration and end-to-end testing.

## Author

**Aftab Alam**

GitHub: [Aftab-0480](https://github.com/Aftab-0480)