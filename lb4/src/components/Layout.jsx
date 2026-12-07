import { Link, Outlet } from 'react-router'
import ThemeToggle from './ThemeToggle'

function Layout() {
  return (
    <div className="app">
      <header className="app-header">
        <h1 className="app-title">
          <Link to="/">Earthquake Dashboard</Link>
        </h1>
        <ThemeToggle />
      </header>
      <Outlet />
    </div>
  )
}

export default Layout
