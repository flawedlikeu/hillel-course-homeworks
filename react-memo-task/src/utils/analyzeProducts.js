const WORK_PER_ITEM = 20000

const computeScore = ({ price, rating }) => {
  let value = 0
  for (let step = 1; step <= WORK_PER_ITEM; step += 1) {
    value += Math.sqrt(price * step) % rating
  }
  return Math.round((value / WORK_PER_ITEM) * 100) / 100
}

const SORTERS = {
  name: (a, b) => a.name.localeCompare(b.name),
  price: (a, b) => a.price - b.price,
  rating: (a, b) => b.rating - a.rating,
  score: (a, b) => b.score - a.score,
}

export const SORT_OPTIONS = [
  { value: 'score', label: 'Score' },
  { value: 'name', label: 'Name' },
  { value: 'price', label: 'Price' },
  { value: 'rating', label: 'Rating' },
]

export function analyzeProducts(products, { query, sortBy }) {
  const needle = query.trim().toLowerCase()
  const items = products
    .filter(({ name, category }) => !needle || `${name} ${category}`.toLowerCase().includes(needle))
    .map((product) => ({ ...product, score: computeScore(product) }))
    .sort(SORTERS[sortBy])

  const total = items.length
  const averagePrice = total ? Math.round(items.reduce((sum, { price }) => sum + price, 0) / total) : 0

  return { items, stats: { total, averagePrice } }
}
