import { Navigate } from 'react-router-dom'

/**
 * ProtectedRoute
 * - requiredRole: 'admin' | 'user' | undefined (any logged-in user)
 * Reads the saved user from localStorage (set by saveAuthSession in api.js)
 */
export default function ProtectedRoute({ children, requiredRole }) {
  const raw = localStorage.getItem('cleanGridUser') || localStorage.getItem('user')
  let user = null
  try {
    user = raw ? JSON.parse(raw) : null
  } catch {
    user = null
  }

  // Not logged in at all → go to login
  if (!user) {
    return <Navigate to="/login" replace />
  }

  // Role check
  if (requiredRole === 'admin' && user.role !== 'admin') {
    // Regular user trying to access admin → redirect to their dashboard
    return <Navigate to="/citizen/dashboard" replace />
  }

  if (requiredRole === 'user' && user.role === 'admin') {
    // Admin trying to access citizen-only page → redirect to admin
    return <Navigate to="/admin" replace />
  }

  return children
}
