<div align="center">

# 📅 EventBooker

### *Streamlined event hall booking — for clubs and admins.*

![React](https://img.shields.io/badge/React_19-20232A?style=for-the-badge&logo=react&logoColor=61DAFB)
![Vite](https://img.shields.io/badge/Vite-646CFF?style=for-the-badge&logo=vite&logoColor=white)
![Express.js](https://img.shields.io/badge/Express.js-000000?style=for-the-badge&logo=express&logoColor=white)
![SQLite](https://img.shields.io/badge/SQLite3-003B57?style=for-the-badge&logo=sqlite&logoColor=white)
![JWT](https://img.shields.io/badge/JWT_Auth-000000?style=for-the-badge&logo=jsonwebtokens&logoColor=white)

</div>

---

## 📖 About

**EventBooker** is a full-stack web application for managing event hall reservations. It uses a split architecture — a React 19 frontend served via Vite, and an Express.js backend with an SQLite3 database.

The system supports two user roles: **Clubs** can browse available halls and make bookings, while **Admins** have full visibility over all reservations and schedules. JWT-based authentication secures all protected routes.

---

## ✨ Features

### 🔐 Authentication & Access Control
- Secure login with **JWT tokens** and **bcryptjs** password hashing
- **Role-Based Access Control (RBAC)** — two distinct roles:
  - **Club** — Browse halls, create bookings, manage own reservations
  - **Admin** — View all bookings across all clubs, manage schedules

### 🏛️ Hall Management
- Pre-seeded database with event halls (capacity, location, facilities)
- Prevents **double-booking conflicts** via server-side time validation

### 📋 Booking System
- Clubs can book halls for specific dates and time slots
- Booking confirmation and management dashboard
- Admin oversight of all pending and confirmed bookings

---

## 🛠️ Tech Stack

### Frontend
| Tool | Detail |
|---|---|
| Framework | React 19 via Vite |
| Routing | React Router DOM |
| HTTP | Axios |
| Styling | Vanilla CSS |

### Backend
| Tool | Detail |
|---|---|
| Framework | Express.js |
| Database | SQLite3 |
| Auth | JWT + bcryptjs |
| Middleware | CORS, dotenv |

---

## 📂 Project Structure

```
EventBooker/
├── client/                 # React frontend
│   ├── src/
│   │   ├── components/     # Reusable UI components
│   │   ├── pages/          # Route-level page components
│   │   └── App.jsx         # Router and layout
│   ├── package.json
│   └── vite.config.js
│
└── server/                 # Express backend
    ├── server.js           # Entry point — routes, middleware
    ├── database.js         # SQLite3 connection & seed data
    ├── routes/             # Auth, halls, bookings routes
    ├── middleware/         # JWT verification
    └── package.json
```

---

## 🚀 Getting Started

### Prerequisites
- Node.js v16+
- npm or yarn

### 1. Clone the repo
```bash
git clone https://github.com/Manan-2007/EventBooker.git
cd EventBooker
```

### 2. Set up the backend
```bash
cd server
npm install
```
Create a `.env` file in `server/`:
```env
PORT=5000
JWT_SECRET=your_secret_key_here
```
```bash
node server.js
# Backend runs on http://localhost:5000
```

### 3. Set up the frontend
```bash
cd ../client
npm install
npm run dev
# Frontend runs on http://localhost:5173
```

---

## Default Credentials (Development)

The database is pre-seeded with the following development accounts:

- **Admin Account**: `admin@gmail.com` / `admin`
- **Club Accounts**: 
  - `evolveai@gmail.com` / `evolveai`
  - `digit@gmail.com` / `digit`
  - `iste@gmail.com` / `iste`

---

<div align="center">

Made by **Manan** · [GitHub](https://github.com/Manan-2007)

</div>
