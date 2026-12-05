import { memo, useContext } from 'react'
import { AppContext } from '../context/AppContext.jsx'

function UserListItem({ userId }) {
  const { users, selectedUserId, favoriteIds, selectUser } = useContext(AppContext)
  const user = users.find(({ id }) => id === userId)

  if (!user) return null

  const isSelected = userId === selectedUserId
  const isFavorite = favoriteIds.includes(userId)

  return (
    <li>
      <button
        className={isSelected ? 'user-item user-item--selected' : 'user-item'}
        type="button"
        onClick={() => selectUser(userId)}
        aria-pressed={isSelected}
      >
        <span className="avatar">{user.avatar}</span>
        <span className="user-item__text">
          <span className="user-item__name">
            {user.name} {isFavorite && <span className="star">★</span>}
          </span>
          <span className="user-item__role">{user.role}</span>
        </span>
      </button>
    </li>
  )
}

export default memo(UserListItem)
