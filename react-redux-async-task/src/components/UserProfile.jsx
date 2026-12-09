import { memo } from 'react'
import { useSelector } from 'react-redux'
import { selectSelectedUser, selectUsersStatus } from '../redux/slices/usersSlice.js'
import FavoriteButton from './FavoriteButton.jsx'
import UserPosts from './UserPosts.jsx'
import UserStats from './UserStats.jsx'

function UserProfile() {
  const user = useSelector(selectSelectedUser)
  const status = useSelector(selectUsersStatus)

  if (!user) {
    return (
      <section className="panel">
        <h2 className="panel__label">Profile</h2>
        <p className="panel__empty">
          {status === 'failed' ? 'Nothing to show yet.' : 'Select someone from the list.'}
        </p>
      </section>
    )
  }

  return (
    <section className="panel profile">
      <h2 className="panel__label">Profile</h2>
      <p className="profile__name">{user.name}</p>
      <p className="profile__role">@{user.username}</p>
      <UserStats />
      <FavoriteButton />
      <UserPosts userId={user.id} />
    </section>
  )
}

export default memo(UserProfile)
