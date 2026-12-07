import { useDashboardStore } from '../store/useDashboardStore'
import { selectTheme, selectToggleTheme } from '../store/selectors'

function ThemeToggle() {
  const theme = useDashboardStore(selectTheme)
  const toggleTheme = useDashboardStore(selectToggleTheme)

  return (
    <button className="theme-toggle" onClick={toggleTheme}>
      {theme === 'light' ? '🌙 Темна тема' : '☀️ Світла тема'}
    </button>
  )
}

export default ThemeToggle
