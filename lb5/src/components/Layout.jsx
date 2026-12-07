import { useEffect } from 'react'
import { Link, Outlet } from 'react-router'
import ThemeToggle from './ThemeToggle'
import { useDashboardStore } from '../store/useDashboardStore'
import { selectTheme } from '../store/selectors'

function Layout() {
  const theme = useDashboardStore(selectTheme)

  useEffect(() => {
    document.documentElement.dataset.theme = theme
  }, [theme])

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
