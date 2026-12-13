/*
  REACT CONCEPTS IN THIS FILE
  - Context API : stores the logged-in user once; Navbar, ProtectedRoute and every page read it.
  - useState    : "user" is null when logged out, an object when logged in.
  - Persisting  : the user is also saved in localStorage so a page refresh keeps you logged in.
  - Custom hook : useAuth() = useContext(Ctx).
  - async/await : login() waits for the API (later the Spring Boot backend) before saving.
*/
import { createContext, useContext, useState } from 'react'
import { authApi } from '../api/mockApi.js'

const Ctx = createContext()
export const useAuth = () => useContext(Ctx)

export function AuthProvider({ children }) {
  // lazy initial state: read the saved user once when the app starts
  const [user, setUser] = useState(() => {
    try { return JSON.parse(localStorage.getItem('em_user')) } catch { return null }
  })

  const save = (u) => {
    setUser(u)
    u ? localStorage.setItem('em_user', JSON.stringify(u)) : localStorage.removeItem('em_user')
  }

  const login = async (creds) => save(await authApi.login(creds))
  const logout = () => save(null)

  return <Ctx.Provider value={{ user, login, logout, updateUser: save }}>{children}</Ctx.Provider>
}
