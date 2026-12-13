// REACT CONCEPT: a simple "presentational" component - no state, no props, just UI.
export default function Footer() {
  return (
    <footer className="mt-12 border-t border-gray-200 dark:border-gray-700 bg-gray-100 dark:bg-gray-900 py-5 text-center text-xs text-gray-600 dark:text-gray-400">
      <p>© 2026 <span className="text-blue-600 font-medium">ElectroMart</span>. All rights reserved By <span className="text-blue-600 font-medium">AchieversIT</span>.</p>
      <div className="mt-1 flex justify-center gap-4 text-sm text-gray-600 dark:text-gray-300">
        <a href="#about">About</a><a href="#contact">Contact</a><a href="#privacy">Privacy Policy</a>
      </div>
    </footer>
  )
}
