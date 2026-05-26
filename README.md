# EventBooker

EventBooker is a comprehensive web application for managing event hall bookings. It features a split architecture with a React-based frontend and an Express-based backend using SQLite for data persistence. The system supports different roles (clubs and admins) to manage and view hall reservations efficiently.

## Features

- **Authentication & Authorization**: Secure login system with role-based access control (RBAC). 
  - **Club Role**: Can browse available halls, book halls for specific dates/times, and manage their own bookings.
  - **Admin Role**: Can oversee all bookings, view hall schedules, and manage overall reservations.
- **Hall Management**: Pre-seeded database with details on various event halls including capacity, location, and facilities.
- **Booking System**: Streamlined interface for clubs to reserve halls and avoid double-booking conflicts.

## Tech Stack

### Frontend (Client)
- **Framework**: React 19 via Vite
- **Routing**: React Router DOM
- **HTTP Client**: Axios
- **Styling**: Vanilla CSS

### Backend (Server)
- **Framework**: Express.js
- **Database**: SQLite3
- **Authentication**: JSON Web Tokens (JWT) & bcryptjs for password hashing
- **Middleware**: CORS, dotenv

## Getting Started

### Prerequisites
- Node.js (v16+ recommended)
- npm or yarn

### Installation

1. **Clone the repository:**
   ```bash
   git clone https://github.com/Manan-2007/EventBooker.git
   cd EventBooker
   ```

2. **Setup the Backend:**
   ```bash
   cd server
   npm install
   ```
   *Create a `.env` file in the `server` directory and add your environment variables (e.g., `PORT=5000`, `JWT_SECRET=your_secret`).*

3. **Setup the Frontend:**
   ```bash
   cd ../client
   npm install
   ```

### Running the Application

You will need two separate terminal windows to run both the client and the server simultaneously.

**Terminal 1 (Backend):**
```bash
cd server
node server.js
# Or if you use nodemon for development:
# npx nodemon server.js
```
The backend server will run on `http://localhost:5000` (or the port specified in your `.env`).

**Terminal 2 (Frontend):**
```bash
cd client
npm run dev
```
The frontend application will start and can typically be accessed at `http://localhost:5173`.

## Default Credentials (Development)

The database is pre-seeded with the following development accounts:

- **Admin Account**: `admin@gmail.com` / `admin`
- **Club Accounts**: 
  - `evolveai@gmail.com` / `evolveai`
  - `digit@gmail.com` / `digit`
  - `iste@gmail.com` / `iste`

## License

This project is licensed under the ISC License.
