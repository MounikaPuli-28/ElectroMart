/*
  REACT CONCEPTS: same ideas as Login (props, controlled inputs, form submit),
  plus a small helper function "field()" that returns JSX, so the three inputs
  are not copy-pasted. [k] is a computed property name: it updates the right field.
*/
import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { authApi } from '../api/mockApi.js'
import AuthShell from '../components/AuthShell.jsx'

export default function Signup({ role }) {
  const admin = role === 'admin'
  const label = admin ? 'Admin' : 'User'
  const nav = useNavigate()
  const [f, setF] = useState({ username: '', email: '', password: '' })
  const [err, setErr] = useState('')

  const submit = async (e) => {
    e.preventDefault()
    setErr('')
    try {
      await authApi.register({ ...f, role })
      nav(admin ? '/admin/login' : '/login')            // registered -> go to login
    } catch (x) {
      setErr(x.message)
    }
  }

  const field = (k, l, t = 'text') => (
    <div>
      <label className="block text-xs mb-1">{l}</label>
      <input type={t} className="input" value={f[k]} onChange={(e) => setF({ ...f, [k]: e.target.value })} required />
    </div>
  )

  return (
    <AuthShell label={`${label} Signup`} switchTo={admin ? { to: '/signup', text: 'Switch to User' } : { to: '/admin/signup', text: 'Switch to Admin' }}>
      <h2 className="text-lg font-semibold mb-3">{label} Signup</h2>
      <form onSubmit={submit} className="space-y-3">
        {field('username', 'Username')}{field('email', 'Email', 'email')}{field('password', 'Password', 'password')}
        {err && <p className="text-sm text-red-600">{err}</p>}
        <button className="btn w-full">Signup</button>
      </form>
      <p className="text-xs mt-3 text-gray-600 dark:text-gray-300">Already registered? <Link className="text-blue-600 ml-1" to={admin ? '/admin/login' : '/login'}>Login</Link></p>
    </AuthShell>
  )
}
