/*
  REACT CONCEPTS
  - Props            : role ("user" or "admin") changes the title, links and redirect.
  - Controlled inputs: the input's value comes from state (f) and onChange updates it,
                       so React always knows what is typed.
  - Form handling    : onSubmit + e.preventDefault() stops the browser reloading the page.
  - useState         : f (form values) and err (error message).
  - useNavigate      : go to the dashboard after a successful login.
  - try / catch      : show the server error message if login fails.
*/
import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext.jsx'
import AuthShell from '../components/AuthShell.jsx'

export default function Login({ role }) {
  const admin = role === 'admin'
  const label = admin ? 'Admin' : 'User'
  const { login } = useAuth()
  const nav = useNavigate()
  const [f, setF] = useState({ username: '', password: '' })
  const [err, setErr] = useState('')

  const submit = async (e) => {
    e.preventDefault()
    setErr('')
    try {
      await login({ ...f, role })                       // ...f copies username + password
      nav(admin ? '/admin/dashboard' : '/dashboard')
    } catch (x) {
      setErr(x.message)
    }
  }

  return (
    <AuthShell label={label} switchTo={admin ? { to: '/login', text: 'Switch to User' } : { to: '/admin/login', text: 'Switch to Admin' }}>
      <h2 className="text-lg font-semibold mb-3">{label} Login</h2>
      <form onSubmit={submit} className="space-y-3">
        <div>
          <label className="block text-xs mb-1">Username</label>
          <input className="input" value={f.username} onChange={(e) => setF({ ...f, username: e.target.value })} required />
        </div>
        <div>
          <label className="block text-xs mb-1">Password</label>
          <input type="password" className="input" value={f.password} onChange={(e) => setF({ ...f, password: e.target.value })} required />
        </div>
        {err && <p className="text-sm text-red-600">{err}</p>}
        <button className="btn w-full">Login</button>
      </form>
      <p className="text-xs mt-3 text-gray-600 dark:text-gray-300">New here? <Link className="text-blue-600 ml-1" to={admin ? '/admin/signup' : '/signup'}>Signup</Link></p>
    </AuthShell>
  )
}
