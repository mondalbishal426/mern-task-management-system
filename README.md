# 🚀 TaskFlow – MERN Task Management System

A modern, full-stack Task Management Application built using the **MERN Stack** (MongoDB, Express.js, React.js, and Node.js).

TaskFlow helps users organize their daily work, manage tasks, track progress, and improve productivity through a clean and responsive dashboard.

## 🚀 Live Demo

**Try TaskFlow here:** [Open TaskFlow](https://taskflow-frontend-ten-liard.vercel.app/)

**Backend API:** https://taskflow-backend-agly.onrender.com

TaskFlow is a full-stack MERN application for managing daily tasks, tracking progress, and organizing work efficiently.

## ✨ Features

### 🔐 Authentication
- User registration and login
- Secure password hashing using bcrypt
- JWT-based authentication
- Protected API routes
- Duplicate email protection
- Password visibility toggle

### 📋 Task Management
- Create new tasks
- Edit existing tasks
- Delete tasks
- Set task priorities (Low, Medium, High)
- Manage task statuses (Pending, In Progress, Completed)
- Add task descriptions and due dates

### 📊 Dashboard
- Total task statistics
- Pending task tracking
- In-progress task tracking
- Completed task tracking
- Task completion progress bar

### 🔎 Additional Features
- Search tasks
- Filter tasks by status
- Sort tasks by date
- Responsive user interface
- Modern dark-themed design

## 🛠️ Technologies Used

**Frontend**
- React.js
- JavaScript
- HTML5
- CSS3
- Axios
- Vite

**Backend**
- Node.js
- Express.js
- MongoDB
- Mongoose
- JWT Authentication
- bcryptjs

**Development Tools**
- Visual Studio Code
- Git
- GitHub
- MongoDB Atlas



## 📸 Screenshots

### 🔐 Login Page

![TaskFlow Login Page](screenshots/login.png)

### 📊 Dashboard

![TaskFlow Dashboard](screenshots/dashboard.png)

## 📁 Project Structure

```text
mern-task-management-system/
│
├── backend/
│   ├── config/
│   ├── middleware/
│   ├── models/
│   ├── routes/
│   ├── .env
│   ├── .gitignore
│   ├── package.json
│   └── server.js
│
├── frontend/
│   ├── src/
│   │   ├── services/
│   │   ├── App.jsx
│   │   ├── App.css
│   │   └── index.css
│   ├── .env
│   ├── .gitignore
│   └── package.json
│
└── README.md
```

## ⚙️ Installation and Setup

### 1. Clone the repository

```bash
git clone https://github.com/mondalbishal426/mern-task-management-system.git
```

### 2. Navigate to the project

```bash
cd mern-task-management-system
```

### 3. Backend setup

```bash
cd backend
npm install
```

Create a `.env` file inside the backend folder:

```env
PORT=5000
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_secret_key
CLIENT_URL=http://localhost:5173
```

Start the backend:

```bash
npm run dev
```

### 4. Frontend setup

Open another terminal:

```bash
cd frontend
npm install
```

Create a `.env` file inside the frontend folder:

```env
VITE_API_URL=http://localhost:5000
```

Start the frontend:

```bash
npm run dev
```

### 5. Open the application

Visit:

http://localhost:5173

## 🔒 Security

- Passwords are hashed before database storage.
- JWT protects authenticated API endpoints.
- Tasks are associated with their respective users.
- Environment variables are excluded from Git.

## 👨‍💻 Developer

**Bishal Mondal**

Software Development | Web Technologies

- GitHub: https://github.com/mondalbishal426
- Portfolio: https://github.com/mondalbishal426

## 🎯 Project Goal

This project was developed to strengthen practical skills in full-stack web development, REST API development, database management, authentication, and modern frontend development.

## 📄 License

This project is available for educational and personal portfolio purposes.

---

⭐ If you find this project useful, consider giving it a star!
