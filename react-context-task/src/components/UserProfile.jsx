import { memo, useContext } from 'react'
import { AppContext } from '../context/AppContext.jsx'
import FavoriteButton from './FavoriteButton.jsx'
import UserStats from './UserStats.jsx'

function UserProfile() {
  const { users, selectedUserId } = useContext(AppContext)
  const user = users.find(({ id }) => id === selectedUserId)

  if (!user) {
    return (
      <section className="card">
        <p>Select a user to see the profile.</p>
      </section>
    )
  }

  return (
    <section className="card profile">
      <span className="avatar avatar--large">{user.avatar}</span>
      <h2>{user.name}</h2>
      <p className="profile__role">{user.role}</p>
      <UserStats />
      <FavoriteButton />
    </section>
  )
}

export default memo(UserProfile)
