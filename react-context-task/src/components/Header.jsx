import { memo, useContext } from 'react'
import { AppContext } from '../context/AppContext.jsx'
import ThemeToggle from './ThemeToggle.jsx'

function Header() {
  const { users, favoriteIds } = useContext(AppContext)

  return (
    <header className="header">
      <div>
        <p className="header__title">Team Directory</p>
        <p className="header__meta">
          {users.length} people · ★ {favoriteIds.length} favorites
        </p>
      </div>
      <ThemeToggle />
    </header>
  )
}

export default memo(Header)
