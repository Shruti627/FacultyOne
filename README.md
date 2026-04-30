# 🚀 FacultyOne

> A focused academic management platform for handling students, subjects, and attendance, with AI-assisted features powered by external APIs like Groq.

---

## 🎯 Overview

FacultyOne simplifies core academic workflows:

- 📚 Manage students and subjects  
- 📊 Track attendance sessions  
- 🤖 Generate academic content using AI APIs (Groq)  
- 🔐 Secure system with authentication  

---

## ✨ Features

| Feature | Description |
|--------|------------|
| 👨‍🎓 Student Management | Full CRUD operations for student data |
| 📘 Subject Management | Organize and manage subjects |
| 📊 Attendance Tracking | Session-based attendance system |
| 🤖 AI Assistance | Question & assignment generation using Groq API |
| 🔐 Authentication | JWT-based login and protected routes |

---

## 🛠️ Tech Stack

| Layer | Technology |
|------|-----------|
| 🎨 Frontend | React (Vite), Context API |
| ⚙️ Backend | Node.js, Express.js |
| 🗄️ Database | MongoDB, Mongoose |
| 🤖 AI Integration | Groq API |

---

## ⚙️ Setup

```bash
git clone https://github.com/Shruti627/student-management-system.git
cd student-management-system
```

### Backend
```bash
cd backend
npm install
```

Create `.env`:
```
PORT=5000
MONGO_URI=your_mongodb_connection
JWT_SECRET=your_secret
GROQ_API_KEY=your_groq_key
```

```bash
npm run dev
```

### Frontend
```bash
cd frontend
npm install
npm run dev
```

---

## 🧠 Key Highlights

- Full-stack MERN architecture  
- Modular backend with separate route handling  
- JWT-based authentication  
- Integration with external AI APIs (Groq)  
- Clean separation of frontend and backend  

---


## 👤 Author

- Ms. Shruti P. Sangvikar 
- https://github.com/Shruti627  

---

## ⭐ Note

FacultyOne is a learning-oriented full-stack project focused on building practical academic workflows with basic AI integration.
