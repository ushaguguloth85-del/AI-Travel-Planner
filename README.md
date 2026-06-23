# AI Travel Planner

## Project Overview

AI Travel Planner is a full-stack web application that helps users create and manage travel plans. Users can register, log in securely, create trips, view their trips on a dashboard, edit trip details, and delete trips.

The application uses JWT authentication for secure access and MongoDB for data storage.

---

## Features

### Authentication

* User Registration
* User Login
* JWT-based Authentication
* Protected Routes
* Logout Functionality

### Trip Management

* Create New Trips
* View All User Trips
* Edit Existing Trips
* Delete Trips
* Personalized Dashboard

### User Interface

* Responsive Design
* Clean Dashboard Layout
* Easy Navigation
* Form Validation

---

## Tech Stack

### Frontend

* Next.js
* React.js
* Tailwind CSS
* Axios

### Backend

* Node.js
* Express.js
* MongoDB
* Mongoose
* JWT Authentication
* bcryptjs

---

## Project Structure

```text
AI-Travel-Planner
│
├── backend
│   ├── controllers
│   ├── middleware
│   ├── models
│   ├── routes
│   ├── .env
│   ├── server.js
│   └── package.json
│
├── frontend
│   ├── app
│   ├── services
│   ├── public
│   ├── package.json
│   └── next.config.js
│
└── README.md
```

---

## Installation

### Clone Repository

```bash
git clone https://github.com/ushaguguloth85-del/AI-Travel-Planner.git
cd AI-Travel-Planner
```

---

## Backend Setup

Navigate to backend folder:

```bash
cd backend
```

Install dependencies:

```bash
npm install
```

Create a `.env` file:

```env
PORT=5000
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_secret_key
OPENAI_API_KEY=your_openai_api_key
```

Start backend server:

```bash
npm start
```

Server runs on:

```text
http://localhost:5000
```

---

## Frontend Setup

Navigate to frontend folder:

```bash
cd frontend
```

Install dependencies:

```bash
npm install
```

Run frontend:

```bash
npm run dev
```

Application runs on:

```text
http://localhost:3000
```

---

## API Endpoints

### Authentication

#### Register

```http
POST /auth/register
```

#### Login

```http
POST /auth/login
```

---

### Trips

#### Create Trip

```http
POST /trips/create
```

#### Get My Trips

```http
GET /trips/my-trips
```

#### Update Trip

```http
PUT /trips/:id
```

#### Delete Trip

```http
DELETE /trips/:id
```

---

## Application Flow

1. User registers an account.
2. User logs in.
3. JWT token is generated.
4. User creates travel plans.
5. Trips are displayed on Dashboard.
6. User can edit or delete trips.
7. User logs out securely.

---

## Future Enhancements

* AI-generated travel itineraries
* Google Maps Integration
* Hotel Recommendations
* Flight Recommendations
* Budget Analytics
* Travel History

---

## Author

**Usha Guguloth**

AI Travel Planner – Full Stack Web Application

- Backend: Render
- Database: MongoDB Atlas

---

## 🧱 System Architecture
