import { useLayoutEffect } from 'react'

function ProductRow({ product, isFavorite, onToggleFavorite, store }) {
  const { id, name, category, price, rating, score } = product

  useLayoutEffect(() => {
    store.recordRowRender()
  })

  return (
    <li className={isFavorite ? 'row row--favorite' : 'row'}>
      <button
        className="row__star"
        type="button"
        aria-pressed={isFavorite}
        aria-label={isFavorite ? `Remove ${name} from favorites` : `Add ${name} to favorites`}
        onClick={() => onToggleFavorite(id)}
      >
        {isFavorite ? '★' : '☆'}
      </button>
      <span className="row__name">
        {name}
        <span className="row__category">{category}</span>
      </span>
      <span className="row__number">{price.toLocaleString('uk-UA')} ₴</span>
      <span className="row__number">{rating.toFixed(1)}</span>
      <span className="row__number row__score">{score.toFixed(2)}</span>
    </li>
  )
}

export default ProductRow
