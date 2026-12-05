import { memo, useContext } from 'react'
import { AppContext } from '../context/AppContext.jsx'

function ThemeToggle() {
  const { theme, toggleTheme } = useContext(AppContext)

  return (
    <button className="link-button" type="button" onClick={toggleTheme}>
      {theme === 'light' ? 'Dark mode' : 'Light mode'}
    </button>
  )
}

export default memo(ThemeToggle)
