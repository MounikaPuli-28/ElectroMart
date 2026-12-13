/*
  REACT CONCEPTS: props (role, children), useContext through useAuth(),
  conditional rendering (return a redirect OR the page), route protection.
*/
import { Navigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext.jsx'

export default function ProtectedRoute({ role, children }) {
  const { user } = useAuth()

  // not logged in -> go to the matching login page
  if (!user) return <Navigate to={role === 'admin' ? '/admin/login' : '/login'} replace />

  // logged in with the WRONG role (user opening an admin URL) -> send to own dashboard
  if (user.role !== role) return <Navigate to={user.role === 'admin' ? '/admin/dashboard' : '/dashboard'} replace />

  return children   // everything fine: show the page
}
