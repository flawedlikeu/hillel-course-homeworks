import { memo } from 'react'
import { useSelector } from 'react-redux'
import { selectSelectedUser } from '../redux/slices/usersSlice.js'
import FavoriteButton from './FavoriteButton.jsx'
import UserStats from './UserStats.jsx'

function UserProfile() {
  const user = useSelector(selectSelectedUser)

  if (!user) {
    return (
      <section className="panel">
        <p>Select someone from the list.</p>
      </section>
    )
  }

  return (
    <section className="panel profile">
      <h2 className="panel__label">Profile</h2>
      <p className="profile__name">{user.name}</p>
      <p className="profile__role">{user.role}</p>
      <UserStats />
      <FavoriteButton />
    </section>
  )
}

export default memo(UserProfile)
