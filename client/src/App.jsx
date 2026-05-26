import { BrowserRouter as Router, Routes, Route, Navigate, Link } from 'react-router-dom';
import { AuthProvider, useAuth } from './context/AuthContext';
import LoginPage from './pages/LoginPage';
import Dashboard from './pages/Dashboard';
import HallBookingPage from './pages/HallBookingPage';
import AdminDashboard from './pages/AdminDashboard';
import AdminHallView from './pages/AdminHallView';
import MyBookingsPage from './pages/MyBookingsPage';

const ProtectedRoute = ({ children }) => {
  const { user } = useAuth();
  if (!user) return <Navigate to="/login" />;
  return children;
};

const DashboardWrapper = () => {
  const { user } = useAuth();
  if (user && user.role === 'admin') {
    return <Navigate to="/admin" />;
  }
  return <Dashboard />;
};

function App() {
  return (
    <Router>
      <AuthProvider>
        <div style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column' }}>
          <Navbar />
          <div style={{ flex: 1, padding: '20px' }} className="container">
            <Routes>
              <Route path="/login" element={<LoginPage />} />
              <Route
                path="/"
                element={
                  <ProtectedRoute>
                    <DashboardWrapper />
                  </ProtectedRoute>
                }
              />
              <Route
                path="/hall/:id"
                element={
                  <ProtectedRoute>
                    <HallBookingPage />
                  </ProtectedRoute>
                }
              />
              <Route
                path="/my-bookings"
                element={
                  <ProtectedRoute>
                    <MyBookingsPage />
                  </ProtectedRoute>
                }
              />
              <Route
                path="/admin"
                element={
                  <ProtectedRoute>
                    <AdminDashboard />
                  </ProtectedRoute>
                }
              />
              <Route
                path="/admin/hall/:id"
                element={
                  <ProtectedRoute>
                    <AdminHallView />
                  </ProtectedRoute>
                }
              />
            </Routes>
          </div>
        </div>
      </AuthProvider>
    </Router>
  );
}

const Navbar = () => {
  const { user, logout } = useAuth();
  if (!user) return null;
  return (
    <nav style={{ background: 'var(--primary)', color: 'white', padding: '1rem' }}>
      <div className="container" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <Link to="/" style={{ fontSize: '1.5rem', fontWeight: 'bold', color: 'white', textDecoration: 'none' }}>Event Booker</Link>
        <div style={{ display: 'flex', gap: '20px', alignItems: 'center' }}>
          {user.role !== 'admin' && (
            <Link to="/my-bookings" style={{ color: 'white', textDecoration: 'underline', cursor: 'pointer' }}>My Bookings</Link>
          )}
          <span>Welcome, {user.name} {user.role === 'admin' && '(Admin)'}</span>
          <button onClick={logout} className="btn" style={{ background: 'rgba(255,255,255,0.2)', color: 'white' }}>Logout</button>
        </div>
      </div>
    </nav>
  );
};

export default App;
