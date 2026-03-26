# BCMS - Birth Certificate Management System (Server)

A robust and scalable RESTful API backend for managing birth certificate applications, issuance, and verification. Built with Node.js, Express.js, and MongoDB.

---

## Table of Contents

- [Overview](#overview)
- [Tech Stack](#tech-stack)
- [Installation](#installation)
- [Environment Configuration](#environment-configuration)
- [Running the Server](#running-the-server)
- [API Documentation](#api-documentation)
  - [Authentication APIs](#authentication-apis)
  - [Application APIs](#application-apis)
  - [Certificate APIs](#certificate-apis)
- [Authentication & Authorization](#authentication--authorization)
- [Project Structure](#project-structure)
- [Middleware](#middleware)
- [Database Models](#database-models)
- [Error Handling](#error-handling)
- [Development](#development)

---

## Overview

The BCMS backend provides a comprehensive solution for:
- **User Authentication**: Secure registration, login, and session management
- **Application Management**: Citizens can submit applications for birth certificates
- **Certificate Issuance**: Administrators can approve applications and issue certificates
- **Certificate Verification**: Public endpoint to verify certificate authenticity

The system implements role-based access control with support for citizen and admin roles, ensuring secure data access and management.

---

## Tech Stack

- **Runtime**: Node.js
- **Framework**: Express.js 5.2.1
- **Database**: MongoDB (Mongoose 8.23.0)
- **Authentication**: JWT (jsonwebtoken 9.0.3)
- **Password Hashing**: bcryptjs 3.0.3
- **Validation**: Zod 4.3.6
- **Development**: Nodemon 3.1.14
- **Environment Management**: dotenv 17.3.1

---

## Installation

### Prerequisites
- Node.js (v14 or higher)
- MongoDB (local or cloud instance)
- npm or yarn package manager

### Setup Steps

1. **Clone the repository** (if applicable)
   ```bash
   git clone <repository-url>
   cd server
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Configure environment variables** (see [Environment Configuration](#environment-configuration))

4. **Start the server**
   ```bash
   npm run dev
   ```

   The server will start on the configured port (default: `5000`)

---

## Environment Configuration

Create a `.env` file in the server root directory with the following variables:

```env
# Server Configuration
PORT=5000
NODE_ENV=development

# Database Configuration
MONGODB_URI=mongodb://localhost:27017/bcms
# OR for MongoDB Atlas:
# MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/bcms

# JWT Configuration
JWT_SECRET=your_jwt_secret_key_here
JWT_EXPIRE=7d

# Application Configuration
APP_NAME=BCMS
APP_VERSION=1.0.0
```

---

## Running the Server

### Development Mode
```bash
npm run dev
```
Launches the server with Nodemon for automatic restarts on file changes.

### Production Mode
```bash
npm start
```

---

## API Documentation

### Base URL
```
http://localhost:5000/api
```

---

### Authentication APIs

Endpoints for user authentication and session management.

#### 1. Register User
- **Endpoint**: `POST /auth/register`
- **Authentication**: ❌ Not required
- **Validation Schema**: User registration schema (email, password, name, etc.)

**Request Body**:
```json
{
  "name": "John Doe",
  "email": "john@example.com",
  "password": "securePassword123",
  "phoneNumber": "1234567890"
}
```

**Response** (201):
```json
{
  "success": true,
  "message": "User registered successfully",
  "data": {
    "id": "user_id",
    "email": "john@example.com",
    "name": "John Doe"
  }
}
```

---

#### 2. Login User
- **Endpoint**: `POST /auth/login`
- **Authentication**: ❌ Not required
- **Validation Schema**: Login schema (email, password)

**Request Body**:
```json
{
  "email": "john@example.com",
  "password": "securePassword123"
}
```

**Response** (200):
```json
{
  "success": true,
  "message": "Login successful",
  "data": {
    "user": {
      "id": "user_id",
      "email": "john@example.com",
      "name": "John Doe",
      "role": "citizen"
    },
    "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9..."
  }
}
```

---

#### 3. Get Current User
- **Endpoint**: `GET /auth/me`
- **Authentication**: ✅ Required (Bearer Token)
- **Authorization**: All authenticated users

**Response** (200):
```json
{
  "success": true,
  "data": {
    "id": "user_id",
    "email": "john@example.com",
    "name": "John Doe",
    "role": "citizen",
    "createdAt": "2024-01-15T10:30:00Z"
  }
}
```

---

#### 4. Logout User
- **Endpoint**: `POST /auth/logout`
- **Authentication**: ✅ Required (Bearer Token)
- **Authorization**: All authenticated users

**Response** (200):
```json
{
  "success": true,
  "message": "Logout successful"
}
```

---

### Application APIs

Endpoints for managing birth certificate applications.

#### 1. Create Application
- **Endpoint**: `POST /application/create`
- **Authentication**: ✅ Required
- **Authorization**: Authenticated citizens
- **Validation Schema**: Application schema

**Request Body**:
```json
{
  "childName": "Jane Doe",
  "dateOfBirth": "2020-05-15",
  "fatherName": "John Doe",
  "motherName": "Mary Doe",
  "birthPlace": "City Hospital",
  "address": "123 Main Street, City"
}
```

**Response** (201):
```json
{
  "success": true,
  "message": "Application created successfully",
  "data": {
    "id": "app_id",
    "userId": "user_id",
    "childName": "Jane Doe",
    "status": "pending",
    "createdAt": "2024-01-15T10:30:00Z"
  }
}
```

---

#### 2. Get My Applications
- **Endpoint**: `GET /application/my-application`
- **Authentication**: ✅ Required
- **Authorization**: Authenticated users (view own applications)

**Response** (200):
```json
{
  "success": true,
  "data": [
    {
      "id": "app_id",
      "childName": "Jane Doe",
      "status": "pending",
      "createdAt": "2024-01-15T10:30:00Z",
      "updatedAt": "2024-01-15T10:30:00Z"
    }
  ]
}
```

---

#### 3. Get All Applications
- **Endpoint**: `GET /application/all`
- **Authentication**: ✅ Required
- **Authorization**: Admin only

**Query Parameters** (optional):
- `status`: Filter by status (pending, approved, rejected)
- `page`: Pagination page number
- `limit`: Results per page

**Response** (200):
```json
{
  "success": true,
  "data": [
    {
      "id": "app_id",
      "userId": "user_id",
      "childName": "Jane Doe",
      "status": "pending",
      "fatherName": "John Doe",
      "motherName": "Mary Doe",
      "createdAt": "2024-01-15T10:30:00Z"
    }
  ]
}
```

---

#### 4. Get Application by ID
- **Endpoint**: `GET /application/:id`
- **Authentication**: ✅ Required
- **Authorization**: Admin only

**Response** (200): Full application details

---

#### 5. Update Application Status
- **Endpoint**: `PATCH /application/:id/status`
- **Authentication**: ✅ Required
- **Authorization**: Admin only

**Request Body**:
```json
{
  "status": "approved",
  "remarks": "Application verified successfully"
}
```

**Response** (200):
```json
{
  "success": true,
  "message": "Application status updated",
  "data": {
    "id": "app_id",
    "status": "approved",
    "remarks": "Application verified successfully"
  }
}
```

---

### Certificate APIs

Endpoints for managing digital certificates.

#### 1. Create Certificate
- **Endpoint**: `POST /certificate/create/:applicationId`
- **Authentication**: ✅ Required
- **Authorization**: Admin only
- **Note**: Can only create for approved applications

**Request Body**: (No body required)

**Response** (201):
```json
{
  "success": true,
  "message": "Certificate created successfully",
  "data": {
    "id": "cert_id",
    "applicationId": "app_id",
    "certificateNumber": "BC-2024-001",
    "childName": "Jane Doe",
    "status": "active",
    "issuedAt": "2024-01-16T10:30:00Z"
  }
}
```

---

#### 2. Get My Certificates
- **Endpoint**: `GET /certificate/my`
- **Authentication**: ✅ Required
- **Authorization**: Authenticated citizens (view own certificates)

**Response** (200):
```json
{
  "success": true,
  "data": [
    {
      "id": "cert_id",
      "certificateNumber": "BC-2024-001",
      "childName": "Jane Doe",
      "status": "active",
      "issuedAt": "2024-01-16T10:30:00Z"
    }
  ]
}
```

---

#### 3. Get All Certificates
- **Endpoint**: `GET /certificate/all`
- **Authentication**: ✅ Required
- **Authorization**: Admin only

**Query Parameters** (optional):
- `status`: Filter by status (active, revoked, expired)
- `issueYear`: Filter by issue year

**Response** (200): Array of all certificates with full details

---

#### 4. Get Certificate by ID
- **Endpoint**: `GET /certificate/:id`
- **Authentication**: ✅ Required
- **Authorization**: Admin only

**Response** (200): Full certificate details

---

#### 5. Update Certificate Status
- **Endpoint**: `PATCH /certificate/:id/status`
- **Authentication**: ✅ Required
- **Authorization**: Admin only
- **Validation Schema**: Certificate status schema

**Request Body**:
```json
{
  "status": "revoked",
  "reason": "Duplicate certificate identified"
}
```

**Response** (200):
```json
{
  "success": true,
  "message": "Certificate status updated",
  "data": {
    "id": "cert_id",
    "status": "revoked",
    "reason": "Duplicate certificate identified"
  }
}
```

---

#### 6. Verify Certificate (Public)
- **Endpoint**: `GET /certificate/verify/:certificateNumber`
- **Authentication**: ❌ Not required (Public endpoint)
- **Authorization**: Public access

**Response** (200):
```json
{
  "success": true,
  "message": "Certificate verified",
  "data": {
    "certificateNumber": "BC-2024-001",
    "childName": "Jane Doe",
    "dateOfBirth": "2020-05-15",
    "status": "active",
    "issuedAt": "2024-01-16T10:30:00Z",
    "isValid": true
  }
}
```

**Response** (404):
```json
{
  "success": false,
  "message": "Certificate not found"
}
```

---

## Authentication & Authorization

### JWT Implementation
- Tokens are issued upon successful login
- Include token in subsequent requests via `Authorization` header:
  ```
  Authorization: Bearer <your_jwt_token>
  ```

### Roles & Permissions

#### Admin Role
- ✅ View all applications and certificates
- ✅ Update application and certificate statuses
- ✅ Create and issue certificates
- ✅ Manage user access

#### Citizen Role
- ✅ Register and login
- ✅ Submit certificate applications
- ✅ View own applications and certificates
- ✅ Verify certificates (public)

---

## Project Structure

```
server/
├── src/
│   ├── config/
│   │   └── db.js                 # Database connection
│   ├── controllers/
│   │   ├── auth.controller.js    # Authentication logic
│   │   ├── application.controller.js
│   │   └── certificate.controller.js
│   ├── middlewares/
│   │   ├── auth.middleware.js    # JWT verification & auth
│   │   ├── role.middleware.js    # Role-based authorization
│   │   └── validate.middleware.js # Input validation
│   ├── models/
│   │   ├── user.model.js
│   │   ├── application.model.js
│   │   └── certificate.model.js
│   ├── routes/
│   │   ├── auth.routes.js
│   │   ├── application.routes.js
│   │   └── certificate.routes.js
│   ├── utils/
│   │   ├── generateToken.js      # JWT token generation
│   │   ├── sanitizeUser.js       # User data sanitization
│   │   └── uniqueCertificate.js  # Certificate uniqueness
│   └── validators/
│       ├── user.validator.js     # User schema validation
│       ├── application.validator.js
│       └── certificate.validator.js
├── app.js                         # Express app configuration
├── server.js                      # Server entry point
├── package.json
└── .env                          # Environment variables
```

---

## Middleware

### protect (Auth Middleware)
- Verifies JWT token in request header
- Extracts and validates user information
- Blocks unauthorized requests

**Usage**: Applied to protected routes requiring authentication

### authorize (Role Middleware)
- Checks user role against required role
- Enforces role-based access control
- Returns 403 Forbidden if unauthorized

**Usage**: Applied to admin-only routes

### validate (Validation Middleware)
- Validates request body against Zod schemas
- Returns validation errors with specific field details
- Ensures data integrity

**Usage**: Applied to routes requiring input validation

---

## Database Models

### User Model
```
- id (ObjectId)
- name (String)
- email (String, unique)
- password (String, hashed)
- role (String, default: "citizen")
- phoneNumber (String)
- createdAt (Date)
- updatedAt (Date)
```

### Application Model
```
- id (ObjectId)
- userId (Reference to User)
- childName (String)
- dateOfBirth (Date)
- fatherName (String)
- motherName (String)
- birthPlace (String)
- address (String)
- status (String, enum: pending|approved|rejected)
- remarks (String)
- createdAt (Date)
- updatedAt (Date)
```

### Certificate Model
```
- id (ObjectId)
- applicationId (Reference to Application)
- userId (Reference to User)
- certificateNumber (String, unique)
- childName (String)
- dateOfBirth (Date)
- status (String, enum: active|revoked|expired)
- reason (String)
- issuedAt (Date)
- expiresAt (Date)
- createdAt (Date)
- updatedAt (Date)
```

---

## Error Handling

The API returns standardized error responses:

```json
{
  "success": false,
  "message": "Error description",
  "error": "Error code (optional)"
}
```

### Common HTTP Status Codes
- **200**: Success
- **201**: Created
- **400**: Bad Request (validation error)
- **401**: Unauthorized (missing/invalid token)
- **403**: Forbidden (insufficient permissions)
- **404**: Not Found
- **500**: Internal Server Error

---

## Development

### Adding New Features

1. **Create a new Controller**: Add business logic
2. **Define Database Model**: Design schema
3. **Create Validators**: Add Zod validation schemas
4. **Setup Routes**: Define API endpoints
5. **Implement Middleware**: Add auth/validation logic
6. **Test Endpoints**: Verify functionality

### Code Standards

- Use ES6+ syntax
- Follow RESTful conventions
- Implement proper error handling
- Validate all inputs
- Use meaningful variable/function names
- Add comments for complex logic
- Implement proper async/await patterns

---

## Support & Contact

For issues, questions, or contributions, please contact the development team.

---

## License

ISC

---

**Last Updated**: March 2026
