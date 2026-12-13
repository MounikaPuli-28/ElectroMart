/*
  REACT CONCEPTS IN THIS FILE
  - Routing        : <Routes> picks ONE <Route> by looking at the browser URL.
  - Props          : role="user" / role="admin" is passed to the SAME Login component,
                     so one component serves both the user page and the admin page (reusability).
  - Children       : <ProtectedRoute> wraps a page; the page is its "children".
  - <Navigate>     : redirects to another URL (e.g. "/" -> "/login").
*/
import { Navigate, Route, Routes } from 'react-router-dom'
import ProtectedRoute from './components/ProtectedRoute.jsx'
import Login from './pages/Login.jsx'
import Signup from './pages/Signup.jsx'
import UserDashboard from './pages/UserDashboard.jsx'
import Cart from './pages/Cart.jsx'
import Profile from './pages/Profile.jsx'
import AdminDashboard from './pages/AdminDashboard.jsx'

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<Navigate to="/login" replace />} />

      {/* public pages (anybody can open) */}
      <Route path="/login" element={<Login role="user" />} />
      <Route path="/signup" element={<Signup role="user" />} />
      <Route path="/admin/login" element={<Login role="admin" />} />
      <Route path="/admin/signup" element={<Signup role="admin" />} />

      {/* user pages (only a logged-in USER can open) */}
      <Route path="/dashboard" element={<ProtectedRoute role="user"><UserDashboard /></ProtectedRoute>} />
      <Route path="/cart" element={<ProtectedRoute role="user"><Cart /></ProtectedRoute>} />
      <Route path="/profile" element={<ProtectedRoute role="user"><Profile role="user" /></ProtectedRoute>} />

      {/* admin pages (only a logged-in ADMIN can open) */}
      <Route path="/admin/dashboard" element={<ProtectedRoute role="admin"><AdminDashboard /></ProtectedRoute>} />
      <Route path="/admin/profile" element={<ProtectedRoute role="admin"><Profile role="admin" /></ProtectedRoute>} />

      {/* any unknown URL goes back to login */}
      <Route path="*" element={<Navigate to="/login" replace />} />
    </Routes>
  )
}
