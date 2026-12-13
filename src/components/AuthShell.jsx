/*
  REACT CONCEPTS: reusable layout component. Login and Signup (user AND admin) all use it.
  Props: label, switchTo (an object {to, text}) and children (the form passed inside).
*/
import { Link } from 'react-router-dom'

export default function AuthShell({ label, switchTo, children }) {
  return (
    <div className="min-h-screen page-bg">
      <div className="flex justify-end p-4">
        <Link to={switchTo.to} className="btn">{switchTo.text}</Link>
      </div>
      <div className="flex flex-col md:flex-row gap-4 justify-center items-stretch max-w-2xl mx-auto mt-10 px-4">
        <div className="md:w-1/2 bg-blue-600 text-white rounded-xl shadow-lg p-6 flex flex-col justify-center min-h-[220px]">
          <h1 className="text-2xl font-bold mb-2">ElectroMart</h1>
          <p className="text-sm mb-4">{label}</p>
          <p className="text-xs">Secure login using Spring Boot &amp; MySQL</p>
        </div>
        <div className="md:w-1/2 card p-5">{children}</div>
      </div>
    </div>
  )
}
