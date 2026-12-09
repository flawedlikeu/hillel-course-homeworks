import { memo } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { selectIsFavorite, selectSelectedUserId, toggleFavorite } from '../redux/slices/usersSlice.js'

function FavoriteButton() {
  const selectedUserId = useSelector(selectSelectedUserId)
  const isFavorite = useSelector((state) => selectIsFavorite(state, selectedUserId))
  const dispatch = useDispatch()

  return (
    <button
      className={isFavorite ? 'button button--on' : 'button'}
      type="button"
      onClick={() => dispatch(toggleFavorite(selectedUserId))}
    >
      {isFavorite ? '★ Starred' : '☆ Star'}
    </button>
  )
}

export default memo(FavoriteButton)
