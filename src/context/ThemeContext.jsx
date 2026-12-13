/*
  REACT CONCEPTS IN THIS FILE
  - Context API   : createContext + Provider shares data (dark, toggle) with the whole app.
  - Custom hook   : useTheme() is our own hook, a short way to call useContext(Ctx).
  - useState      : "dark" is state; when it changes React re-renders the components using it.
  - useEffect     : runs AFTER render. Here it adds/removes the "dark" CSS class on <html>
                    and saves the choice in localStorage. It re-runs only when [dark] changes.
  - Lazy state    : useState(() => ...) reads localStorage only once, on the first render.
*/
import { createContext, useContext, useEffect, useState } from 'react'

const Ctx = createContext()
export const useTheme = () => useContext(Ctx)

export function ThemeProvider({ children }) {
  const [dark, setDark] = useState(() => localStorage.getItem('em_dark') === '1')

  useEffect(() => {
    document.documentElement.classList.toggle('dark', dark)
    localStorage.setItem('em_dark', dark ? '1' : '0')
  }, [dark])

  return <Ctx.Provider value={{ dark, toggle: () => setDark((d) => !d) }}>{children}</Ctx.Provider>
}
