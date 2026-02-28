# Project Management API

This is a RESTful backend API built using Node.js, Express, and MongoDB.  
It manages Users, Projects, Boards, Tasks, and Comments with JWT Authentication.

---

## Repository Structure

project-management-api/
│
├── src/
│   ├── config/        # Database connection
│   ├── controllers/   # Business logic
│   ├── middleware/    # Auth & error handling
│   ├── models/        # Mongoose schemas
│   ├── routes/        # API route definitions
│   ├── utils/         # Helper functions
│   └── app.js         # Express app setup
│
├── server.js          # Entry point
├── .env               # Environment variables (not pushed to GitHub)
└── package.json       # Dependencies & scripts

---

##  How to Run the Project

### 1️ Clone the Repository

```bash
git clone https://github.com/your-username/project-management-api.git
cd project-management-api
```

### 2 Install dependencies
npm install

### 3 Create .env File
PORT=5000
MONGO_URI=mongodb://localhost:27017/projectdb
JWT_SECRET=your_secret_key
JWT_REFRESH_SECRET=your_refresh_secret

### 4 Start the Server
node server.js
nodemon server.js

