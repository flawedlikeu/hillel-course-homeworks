import { memo, useContext } from 'react'
import { AppContext } from '../context/AppContext.jsx'
import ThemeToggle from './ThemeToggle.jsx'

function Header() {
  const { users, favoriteIds } = useContext(AppContext)

  return (
    <header className="header">
      <div>
        <h1 className="header__title">Team Directory</h1>
        <p className="header__meta">
          {users.length} people, {favoriteIds.length} starred
        </p>
      </div>
      <ThemeToggle />
    </header>
  )
}

export default memo(Header)
