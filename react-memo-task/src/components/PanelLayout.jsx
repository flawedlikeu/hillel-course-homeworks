import MetricsBoard from './MetricsBoard.jsx'

function PanelLayout({ tag, title, description, store, stats, favoritesCount, children }) {
  return (
    <section className="panel">
      <p className="panel__tag">{tag}</p>
      <h2 className="panel__title">{title}</h2>
      <p className="panel__description">{description}</p>
      <MetricsBoard store={store} />
      <p className="panel__summary">
        {stats.total} products · average price {stats.averagePrice.toLocaleString('uk-UA')} ₴ ·{' '}
        {favoritesCount} starred
      </p>
      <div className="list-head" aria-hidden="true">
        <span />
        <span>Product</span>
        <span>Price</span>
        <span>Rating</span>
        <span>Score</span>
      </div>
      <ul className="list">{children}</ul>
    </section>
  )
}

export default PanelLayout
