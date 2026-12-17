import { useLayoutEffect, useState } from 'react'
import { products } from '../data/products.js'
import { analyzeProducts } from '../utils/analyzeProducts.js'
import { createMetricsStore } from '../utils/metricsStore.js'
import { toggleId } from '../utils/toggleId.js'
import PanelLayout from './PanelLayout.jsx'
import ProductRow from './ProductRow.jsx'

function PlainPanel({ query, sortBy }) {
  const [store] = useState(createMetricsStore)
  const [favoriteIds, setFavoriteIds] = useState(() => new Set())
  store.markRenderStart()

  const { items, stats } = store.measureCalculation(() =>
    analyzeProducts(products, { query, sortBy }),
  )

  const toggleFavorite = (id) => setFavoriteIds((prev) => toggleId(prev, id))

  useLayoutEffect(() => {
    store.recordPanelRender()
  })

  return (
    <PanelLayout
      tag="Before"
      title="Without memoization"
      description="The list is recalculated and every row is rendered again on each render of the panel."
      store={store}
      stats={stats}
      favoritesCount={favoriteIds.size}
    >
      {items.map((product) => (
        <ProductRow
          key={product.id}
          product={product}
          isFavorite={favoriteIds.has(product.id)}
          onToggleFavorite={toggleFavorite}
          store={store}
        />
      ))}
    </PanelLayout>
  )
}

export default PlainPanel
