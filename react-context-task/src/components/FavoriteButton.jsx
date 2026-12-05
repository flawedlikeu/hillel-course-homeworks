import { memo, useContext } from 'react'
import { AppContext } from '../context/AppContext.jsx'

function FavoriteButton() {
  const { selectedUserId, favoriteIds, toggleFavorite } = useContext(AppContext)
  const isFavorite = favoriteIds.includes(selectedUserId)

  return (
    <button className="button" type="button" onClick={() => toggleFavorite(selectedUserId)}>
      {isFavorite ? '★ Remove from favorites' : '☆ Add to favorites'}
    </button>
  )
}

export default memo(FavoriteButton)
