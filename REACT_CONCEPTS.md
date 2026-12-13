# React concepts used in ElectroMart (notes to explain to your mentor)

| Concept | Where it is used | What to say |
|---|---|---|
| Components | every file in `components/` and `pages/` | Small reusable pieces of UI; the page is built by combining them |
| JSX | all files | HTML-like syntax written inside JavaScript |
| Props | `Login role="admin"`, `CategoryBar active onChange`, `Layout footer width` | Data passed from parent to child; one Login component serves user and admin |
| children | `Layout`, `ProtectedRoute`, `AuthShell` | A component wrapped around other content |
| useState | Login, Cart, dashboards, Profile | Data that changes; when it changes React redraws the screen |
| useEffect | `ThemeContext`, `useProducts`, `Cart` | Code that runs after render (load data, save to localStorage) |
| useContext + Context API | `AuthContext`, `ThemeContext` | Share logged-in user and dark mode with all components without passing props down |
| useRef | `Profile`, `AdminDashboard` | Direct access to the file input element |
| useMemo | `UserDashboard` | Recalculate the filtered list only when products or category change |
| useCallback | `useProducts`, `Cart` | Keep a function the same between renders |
| Custom hooks | `useProducts`, `useAuth`, `useTheme` | Reuse logic across components |
| React Router | `App.jsx`, `Navbar`, `ProtectedRoute` | Routes, Link, Navigate, useNavigate |
| Protected routes | `ProtectedRoute.jsx` | Login and role check before showing a page |
| Controlled components | all forms | Input value stored in state, updated in onChange |
| Lists and keys | product cards, cart rows, category chips | `.map()` with a unique `key` |
| Conditional rendering | `&&`, `? :`, early `return` | Show or hide parts of the screen |
| Lifting state up | `CategoryBar`, `Pagination` | Parent owns the state, child tells it what changed |
| Event handling | onClick, onChange, onSubmit | User actions |
| async / await | `AuthContext`, `Cart`, services | Wait for the API (later the Spring Boot backend) |

## Short way to explain the flow
1. `main.jsx` starts React and wraps the app with BrowserRouter, ThemeProvider and AuthProvider.
2. `App.jsx` decides which page to show from the URL.
3. `ProtectedRoute` checks the logged-in user (from AuthContext) and the role.
4. Pages use hooks (`useState`, `useEffect`, `useProducts`) to get data and keep screen state.
5. Pages are built from small components with props.
6. Data comes from `api/mockApi.js` now; it will be replaced by axios calls to Spring Boot.
