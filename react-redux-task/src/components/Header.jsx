import { memo } from 'react'
import { useSelector } from 'react-redux'
import { selectFavoritesCount, selectUsersCount } from '../redux/slices/usersSlice.js'
import ThemeToggle from './ThemeToggle.jsx'

function Header() {
  const usersCount = useSelector(selectUsersCount)
  const favoritesCount = useSelector(selectFavoritesCount)

  return (
    <header className="header">
      <div>
        <h1 className="header__title">Team Directory</h1>
        <p className="header__meta">
          {usersCount} people, {favoritesCount} starred
        </p>
      </div>
      <ThemeToggle />
    </header>
  )
}

export default memo(Header)
