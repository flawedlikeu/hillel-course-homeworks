import { memo, useContext } from 'react'
import { AppContext } from '../context/AppContext.jsx'

function FavoriteButton() {
  const { selectedUserId, favoriteIds, toggleFavorite } = useContext(AppContext)
  const isFavorite = favoriteIds.includes(selectedUserId)

  return (
    <button
      className={isFavorite ? 'button button--on' : 'button'}
      type="button"
      onClick={() => toggleFavorite(selectedUserId)}
    >
      {isFavorite ? '★ Starred' : '☆ Star'}
    </button>
  )
}

export default memo(FavoriteButton)
