import { memo, useContext } from 'react'
import { AppContext } from '../context/AppContext.jsx'
import FavoriteButton from './FavoriteButton.jsx'
import UserStats from './UserStats.jsx'

function UserProfile() {
  const { users, selectedUserId } = useContext(AppContext)
  const user = users.find(({ id }) => id === selectedUserId)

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
