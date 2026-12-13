/*
  REACT CONCEPTS: composition with "children" and default props.
  Every page is wrapped in <Layout>, so Navbar + Footer are written only once.
  Props with default values: footer = true, width = 'max-w-4xl'.
*/
import Navbar from './Navbar.jsx'
import Footer from './Footer.jsx'

export default function Layout({ children, footer = true, width = 'max-w-4xl' }) {
  return (
    <div className="min-h-screen flex flex-col page-bg">
      <Navbar />
      <main className="flex-1">
        <div className={`${width} mx-auto px-4 py-4`}>{children}</div>
      </main>
      {footer && <Footer />}
    </div>
  )
}
