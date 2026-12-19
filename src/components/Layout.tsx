import { NavLink, Outlet, useNavigate } from 'react-router-dom'
import { useAuthStore } from '../store/authStore'

export default function Layout() {
  const navigate = useNavigate()
  const token = useAuthStore((state) => state.token)
  const user = useAuthStore((state) => state.user)
  const signOut = useAuthStore((state) => state.signOut)

  function handleLogout() {
    signOut()
    navigate('/login')
  }

  return (
    <div className="app">
      <header className="site-header">
        <p className="brand">FitBook</p>
        <nav aria-label="Main navigation">
          <ul className="nav-list">
            <li><NavLink to="/" end>Home</NavLink></li>
            <li><NavLink to="/classes" end>Classes</NavLink></li>
            {token ? (
              <>
                <li><NavLink to="/classes/new">Add class</NavLink></li>
                <li className="nav-user">{user?.name}</li>
                <li>
                  <button type="button" className="nav-button" onClick={handleLogout}>
                    Logout
                  </button>
                </li>
              </>
            ) : (
              <li><NavLink to="/login">Login</NavLink></li>
            )}
          </ul>
        </nav>
      </header>

      <main className="main">
        <Outlet />
      </main>

      <footer className="site-footer">
        <p>Demo app: changes are kept in memory and reset when you refresh.</p>
      </footer>
    </div>
  )
}