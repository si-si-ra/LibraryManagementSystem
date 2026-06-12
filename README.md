# 📚 LibraFlow — Library Management System
**Day 12 of 100 Projects in 100 Days Challenge**

A full-stack Library Management System built with **Django REST Framework** (backend) and **React + Vite** (frontend).

---

## ✨ Features

### 👤 User Features
- Register & Login with JWT authentication
- Browse and search books by title, author, category
- Borrow books (14-day loan period)
- Return books
- View borrow history with overdue alerts

### 🔑 Admin Features
- Full book CRUD (Add, Edit, Delete books with cover images)
- View all registered users
- Manage all borrow/return activity
- Mark books as returned on behalf of users
- Dashboard with library statistics

---

## 🛠️ Tech Stack

| Layer | Technology |
|-------|-----------|
| Backend | Django 4.2, Django REST Framework |
| Auth | JWT via `djangorestframework-simplejwt` |
| Database | SQLite (dev) |
| Frontend | React 18, Vite |
| Routing | React Router v6 |
| HTTP | Axios (with JWT interceptor + auto-refresh) |
| Styling | Bootstrap 5 + Custom CSS |

---

## 📁 Project Structure

```
library_system/
├── library_backend/
│   ├── accounts/       # User model, register, login
│   ├── books/          # Book CRUD
│   ├── borrow/         # Borrow/Return logic
│   ├── config/         # Django settings, URLs
│   ├── media/          # Uploaded book covers
│   ├── db.sqlite3
│   ├── manage.py
│   ├── requirements.txt
│   └── start.sh
│
└── library_frontend/
    ├── src/
    │   ├── components/     # Sidebar, BookCard, Layout
    │   ├── context/        # AuthContext (JWT state)
    │   ├── pages/          # All page components
    │   └── services/       # api.js (Axios instance)
    ├── package.json
    └── start.sh
```

---

## 🚀 Setup & Run

### Backend

```bash
cd library_backend
bash start.sh
# OR manually:
python -m venv venv && source venv/bin/activate
pip install -r requirements.txt
python manage.py migrate
python manage.py runserver
```

Backend runs at: **http://127.0.0.1:8000**

### Frontend

```bash
cd library_frontend
bash start.sh
# OR: npm install && npm run dev
```

Frontend runs at: **http://localhost:5173**

---

## 👤 Demo Credentials

| Role | Username | Password |
|------|----------|----------|
| Admin | `admin` | `admin123` |
| User | `john` | `john123` |

---

## 🔗 API Endpoints

### Auth
| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | `/api/register/` | Register new user |
| POST | `/api/login/` | Login (returns JWT) |
| GET | `/api/profile/` | Current user profile |
| GET | `/api/users/` | All users (admin only) |
| POST | `/api/token/refresh/` | Refresh access token |

### Books
| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/books/` | List all books (supports `?search=&category=`) |
| GET | `/api/books/<id>/` | Book detail |
| POST | `/api/books/create/` | Add book (admin) |
| PUT | `/api/books/<id>/update/` | Update book (admin) |
| DELETE | `/api/books/<id>/delete/` | Delete book (admin) |
| GET | `/api/categories/` | List categories |

### Borrow
| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | `/api/borrow/` | Borrow a book |
| PUT | `/api/return/<id>/` | Return a book |
| GET | `/api/my-books/` | User's borrow history |
| GET | `/api/all-borrows/` | All borrows (admin) |

---

## 📄 Resume Description

> Built a full-stack Library Management System using React (Vite) and Django REST Framework. Implemented JWT authentication with token auto-refresh, role-based access control (admin/user), book inventory management with image uploads, borrowing and return workflows with 14-day due dates, overdue tracking, and responsive UI.

**Skills demonstrated:** React · Django REST Framework · JWT · CRUD APIs · Axios · React Router · SQLite · Role-Based Auth · File Uploads

---

*Day 12 / 100 — LibraFlow*
