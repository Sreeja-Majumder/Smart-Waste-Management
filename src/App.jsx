import { Routes, Route, Navigate } from 'react-router-dom';
import ProtectedRoute from './components/ProtectedRoute';

// Public Pages
import Home from './pages/Home';
import About from './pages/About';
import Contact from './pages/Contact';
import Login from './pages/Login';
import Register from './pages/Register';

// User (Citizen) Pages
import Dashboard from './pages/Dashboard';

// Admin Pages (Member 3)
import DashboardPage from './pages/admin/DashboardPage';
import UsersPage from './pages/admin/UsersPage';
import ComplaintsPage from './pages/admin/ComplaintsPage';
import WorkersPage from './pages/admin/WorkersPage';
import NotificationsPage from './pages/admin/NotificationsPage';

// Schedule/Analytics Pages (Member 4)
import MainLayout from './layout/MainLayout';
import ScheduleManagement from './pages/ScheduleManagement';
import CollectionSchedule from './pages/CollectionSchedule';
import AnalyticsDashboard from './pages/AnalyticsDashboard';
import Reports from './pages/Reports';

function App() {
  return (
    <Routes>
      {/* ── Public Routes ── */}
      <Route path="/" element={<Home />} />
      <Route path="/about" element={<About />} />
      <Route path="/contact" element={<Contact />} />
      <Route path="/login" element={<Login />} />
      <Route path="/register" element={<Register />} />

      {/* Old /dashboard link fix → redirect to correct path */}
      <Route path="/dashboard" element={<Navigate to="/citizen/dashboard" replace />} />

      {/* ── Citizen (User) Routes — logged-in users only ── */}
      <Route
        path="/citizen/dashboard"
        element={
          <ProtectedRoute requiredRole="user">
            <Dashboard />
          </ProtectedRoute>
        }
      />

      {/* ── Admin Routes — admin role only ── */}
      <Route
        path="/admin"
        element={
          <ProtectedRoute requiredRole="admin">
            <DashboardPage />
          </ProtectedRoute>
        }
      />
      <Route
        path="/admin/users"
        element={
          <ProtectedRoute requiredRole="admin">
            <UsersPage />
          </ProtectedRoute>
        }
      />
      <Route
        path="/admin/complaints"
        element={
          <ProtectedRoute requiredRole="admin">
            <ComplaintsPage />
          </ProtectedRoute>
        }
      />
      <Route
        path="/admin/workers"
        element={
          <ProtectedRoute requiredRole="admin">
            <WorkersPage />
          </ProtectedRoute>
        }
      />
      <Route
        path="/admin/notifications"
        element={
          <ProtectedRoute requiredRole="admin">
            <NotificationsPage />
          </ProtectedRoute>
        }
      />

      {/* ── Schedule/Analytics Routes (Member 4) — admin only ── */}
      <Route
        path="/schedule"
        element={
          <ProtectedRoute requiredRole="admin">
            <MainLayout />
          </ProtectedRoute>
        }
      >
        <Route index element={<ScheduleManagement />} />
        <Route path="collection" element={<CollectionSchedule />} />
        <Route path="analytics" element={<AnalyticsDashboard />} />
        <Route path="reports" element={<Reports />} />
      </Route>
    </Routes>
  );
}

export default App;
