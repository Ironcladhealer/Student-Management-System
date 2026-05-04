# StudentHub | Student Management System 🎓

A modern, full-stack student management platform designed for seamless academic record-keeping. Built with a high-contrast **Pink & Black** aesthetic, this system bridges the gap between a sleek React interface and a robust cloud-integrated backend.

## 🚀 Live Demo
- **Frontend (UI):** https://student-hub-client.vercel.app/
- **Backend (API):** https://student-hub-api.vercel.app/api/students

---

## ✨ Features
- **Modern UI:** Responsive design using React-Bootstrap with a custom glassmorphism theme.
- **Full CRUD:** Create, View, and Delete student records in real-time.
- **Persistent Storage:** Integrated with Turso (LibSQL) for cloud-based data persistence.
- **Multi-Page Navigation:** Seamless routing using React Router.
- **RESTful API:** Decoupled architecture allowing for scalable frontend-backend communication.

---

## 🛠️ Technical Stack

### Frontend
- **Framework:** React.js (Vite)
- **Styling:** Bootstrap 5 & Custom CSS
- **Icons:** React Icons (FontAwesome)
- **State Management:** React Hooks (useState, useEffect)

### Backend
- **Runtime:** Node.js
- **Framework:** Express.js
- **Database:** Turso (SQLite/LibSQL)
- **Deployment:** Vercel (Serverless Functions)

---

## 📂 Project Structure
```text
/
├── backend/                # Node.js Express Server
│   ├── db/                 # Turso connection logic
│   ├── routes/             # API Endpoints (CRUD)
│   ├── server.js           # Entry point
│   └── vercel.json         # Vercel configuration
└── frontend/               # React Vite Application
    ├── src/
    │   ├── App.jsx         # Multi-page logic & Routing
    │   └── App.css         # Pink & Black theme styling
    └── vite.config.js      # Proxy settings