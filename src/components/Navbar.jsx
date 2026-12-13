/*
  REACT CONCEPTS: useContext (user, theme), useNavigate (move to another page from code),
  <Link> (navigation without page reload), conditional rendering (admin has no cart icon),
  event handlers (onClick).
*/
import { Link, useNavigate } from 'react-router-dom'
import { Moon, Sun, ShoppingCart, CircleUser, LogOut } from 'lucide-react'
import { useAuth } from '../context/AuthContext.jsx'
import { useTheme } from '../context/ThemeContext.jsx'

export default function Navbar() {
  const { user, logout } = useAuth()
  const { dark, toggle } = useTheme()
  const nav = useNavigate()

  const admin = user?.role === 'admin'        // ?. = do not crash if user is null
  const base = admin ? '/admin' : ''          // admin URLs start with /admin
  const link = 'flex items-center gap-1 text-sm text-gray-700 dark:text-gray-200 hover:text-blue-600'

  return (
    <header className="bg-white dark:bg-gray-900 shadow-sm">
      <div className="flex items-center justify-between px-4 h-14">
        <Link to={`${base}/dashboard`} className="text-xl font-bold text-blue-600">ElectroMart</Link>
        <nav className="flex items-center gap-4">
          <button onClick={toggle} className="p-2 rounded-full bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-200" aria-label="Toggle dark mode">
            {dark ? <Sun size={16} /> : <Moon size={16} />}
          </button>

          {/* conditional rendering: && shows the cart icon only for normal users */}
          {!admin && <Link to="/cart" className={link} aria-label="Cart"><ShoppingCart size={18} /></Link>}

          <Link to={`${base}/profile`} className={link}><CircleUser size={18} /> Profile</Link>
          <button className={link} onClick={() => { logout(); nav(admin ? '/admin/login' : '/login') }}>
            <LogOut size={18} /> Logout
          </button>
        </nav>
      </div>
    </header>
  )
}
