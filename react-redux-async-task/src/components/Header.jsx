import { memo } from 'react'
import { useSelector } from 'react-redux'
import {
  selectFavoritesCount,
  selectUsersCount,
  selectUsersStatus,
} from '../redux/slices/usersSlice.js'
import ThemeToggle from './ThemeToggle.jsx'

function Header() {
  const usersCount = useSelector(selectUsersCount)
  const favoritesCount = useSelector(selectFavoritesCount)
  const status = useSelector(selectUsersStatus)

  const meta =
    status === 'loading' && usersCount === 0
      ? 'Loading people…'
      : `${usersCount} people, ${favoritesCount} starred`

  return (
    <header className="header">
      <div>
        <h1 className="header__title">Team Directory</h1>
        <p className="header__meta">{meta}</p>
      </div>
      <ThemeToggle />
    </header>
  )
}

export default memo(Header)
