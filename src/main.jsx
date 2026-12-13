/*
  REACT CONCEPTS IN THIS FILE
  1. Entry point  : index.html has <div id="root">; React draws the whole app inside it.
  2. Component tree: <App /> is the top component; every page/component is a child of it.
  3. Context Providers: ThemeProvider and AuthProvider wrap <App />, so ANY component below
     can read the dark-mode flag and the logged-in user (no need to pass props down every level).
  4. React Router: BrowserRouter turns on URL-based navigation (/login, /dashboard ...).
*/
import React from 'react'
import ReactDOM from 'react-dom/client'
import { BrowserRouter } from 'react-router-dom'
import App from './App.jsx'
import { AuthProvider } from './context/AuthContext.jsx'
import { ThemeProvider } from './context/ThemeContext.jsx'
import './index.css'

ReactDOM.createRoot(document.getElementById('root')).render(
  <BrowserRouter>
    <ThemeProvider>
      <AuthProvider>
        <App />
      </AuthProvider>
    </ThemeProvider>
  </BrowserRouter>
)
