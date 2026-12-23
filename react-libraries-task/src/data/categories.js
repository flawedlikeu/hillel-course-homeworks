import {
  FaBasketShopping,
  FaBusSimple,
  FaGamepad,
  FaHeartPulse,
  FaHouse,
  FaUtensils,
} from 'react-icons/fa6'

export const CATEGORIES = [
  { id: 'groceries', name: 'Groceries', icon: FaBasketShopping, color: '#3f7d58' },
  { id: 'cafes', name: 'Cafes', icon: FaUtensils, color: '#a3476b' },
  { id: 'transport', name: 'Transport', icon: FaBusSimple, color: '#2c4f86' },
  { id: 'home', name: 'Home', icon: FaHouse, color: '#6b5b95' },
  { id: 'health', name: 'Health', icon: FaHeartPulse, color: '#b23a48' },
  { id: 'fun', name: 'Fun', icon: FaGamepad, color: '#2a7f8e' },
]

export const DEFAULT_COLORS = Object.fromEntries(CATEGORIES.map(({ id, color }) => [id, color]))

export const findCategory = (categoryId) => CATEGORIES.find(({ id }) => id === categoryId)
