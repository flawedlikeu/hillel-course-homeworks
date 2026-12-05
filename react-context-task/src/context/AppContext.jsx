import { createContext } from 'react'

export const AppContext = createContext({
  theme: 'light',
  users: [],
  selectedUserId: null,
  favoriteIds: [],
  toggleTheme: () => {},
  selectUser: () => {},
  toggleFavorite: () => {},
})
