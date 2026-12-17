const PRODUCT_COUNT = 500

const CATEGORIES = ['Books', 'Electronics', 'Garden', 'Kitchen', 'Sports', 'Toys']
const ADJECTIVES = ['Compact', 'Classic', 'Smart', 'Eco', 'Pro', 'Mini', 'Deluxe', 'Light', 'Rugged', 'Quiet']
const NOUNS = ['Lamp', 'Kettle', 'Backpack', 'Speaker', 'Planter', 'Notebook', 'Racket', 'Puzzle', 'Blender', 'Bottle']

const createRandom = (seed) => {
  let state = seed
  return () => {
    state = (state * 1664525 + 1013904223) % 4294967296
    return state / 4294967296
  }
}

const random = createRandom(42)
const pick = (list) => list[Math.floor(random() * list.length)]

export const products = Array.from({ length: PRODUCT_COUNT }, (_, index) => ({
  id: index + 1,
  name: `${pick(ADJECTIVES)} ${pick(NOUNS)} ${index + 1}`,
  category: pick(CATEGORIES),
  price: Math.round(200 + random() * 4800),
  rating: Math.round((2.5 + random() * 2.5) * 10) / 10,
}))
