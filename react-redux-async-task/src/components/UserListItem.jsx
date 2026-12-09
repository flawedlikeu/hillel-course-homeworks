import { memo } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import {
  selectIsFavorite,
  selectSelectedUserId,
  selectUser,
  selectUserById,
} from '../redux/slices/usersSlice.js'

function UserListItem({ userId }) {
  const user = useSelector((state) => selectUserById(state, userId))
  const isSelected = useSelector((state) => selectSelectedUserId(state) === userId)
  const isFavorite = useSelector((state) => selectIsFavorite(state, userId))
  const dispatch = useDispatch()

  if (!user) return null

  return (
    <li>
      <button
        className={isSelected ? 'user-row user-row--selected' : 'user-row'}
        type="button"
        onClick={() => dispatch(selectUser(userId))}
        aria-pressed={isSelected}
      >
        <span className="user-row__num">{String(userId).padStart(2, '0')}</span>
        <span className="user-row__name">{user.name}</span>
        <span className="user-row__role">{user.company}</span>
        <span className="user-row__star" aria-label={isFavorite ? 'starred' : undefined}>
          {isFavorite ? '★' : ''}
        </span>
      </button>
    </li>
  )
}

export default memo(UserListItem)
