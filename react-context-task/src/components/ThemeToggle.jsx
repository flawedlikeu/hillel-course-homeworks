import { memo, useContext } from 'react'
import { AppContext } from '../context/AppContext.jsx'

function ThemeToggle() {
  const { theme, toggleTheme } = useContext(AppContext)
  const nextTheme = theme === 'light' ? 'dark' : 'light'

  return (
    <button className="button button--ghost" type="button" onClick={toggleTheme}>
      {theme === 'light' ? '🌙' : '☀️'} Switch to {nextTheme}
    </button>
  )
}

export default memo(ThemeToggle)
