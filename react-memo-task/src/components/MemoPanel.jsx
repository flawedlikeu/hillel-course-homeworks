import { memo, useCallback, useLayoutEffect, useMemo, useState } from 'react'
import { products } from '../data/products.js'
import { analyzeProducts } from '../utils/analyzeProducts.js'
import { createMetricsStore } from '../utils/metricsStore.js'
import { toggleId } from '../utils/toggleId.js'
import MemoProductRow from './MemoProductRow.jsx'
import PanelLayout from './PanelLayout.jsx'

function MemoPanel({ query, sortBy }) {
  const [store] = useState(createMetricsStore)
  const [favoriteIds, setFavoriteIds] = useState(() => new Set())
  store.markRenderStart()

  const { items, stats } = useMemo(
    () => store.measureCalculation(() => analyzeProducts(products, { query, sortBy })),
    [store, query, sortBy],
  )

  const toggleFavorite = useCallback((id) => setFavoriteIds((prev) => toggleId(prev, id)), [])

  useLayoutEffect(() => {
    store.recordPanelRender()
  })

  return (
    <PanelLayout
      tag="After"
      title="With useMemo, useCallback and React.memo"
      description="The list is recalculated only when the search or sort changes, and only rows with new props render again."
      store={store}
      stats={stats}
      favoritesCount={favoriteIds.size}
    >
      {items.map((product) => (
        <MemoProductRow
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

export default memo(MemoPanel)
