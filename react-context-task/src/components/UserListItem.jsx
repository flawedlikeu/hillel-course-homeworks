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
        className={isSelected ? 'user-row user-row--selected' : 'user-row'}
        type="button"
        onClick={() => selectUser(userId)}
        aria-pressed={isSelected}
      >
        <span className="user-row__num">{String(userId).padStart(2, '0')}</span>
        <span className="user-row__name">{user.name}</span>
        <span className="user-row__role">{user.role}</span>
        <span className="user-row__star" aria-label={isFavorite ? 'starred' : undefined}>
          {isFavorite ? '★' : ''}
        </span>
      </button>
    </li>
  )
}

export default memo(UserListItem)
