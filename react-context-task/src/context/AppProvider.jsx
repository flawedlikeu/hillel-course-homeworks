import { useCallback, useEffect, useMemo, useState } from 'react'
import { AppContext } from './AppContext.jsx'
import { INITIAL_USERS } from './users.js'

function AppProvider({ children }) {
  const [theme, setTheme] = useState('light')
  const [users] = useState(INITIAL_USERS)
  const [selectedUserId, setSelectedUserId] = useState(INITIAL_USERS[0].id)
  const [favoriteIds, setFavoriteIds] = useState([])

  useEffect(() => {
    document.documentElement.dataset.theme = theme
  }, [theme])

  const toggleTheme = useCallback(() => {
    setTheme((prev) => (prev === 'light' ? 'dark' : 'light'))
  }, [])

  const selectUser = useCallback((id) => setSelectedUserId(id), [])

  const toggleFavorite = useCallback((id) => {
    setFavoriteIds((prev) => (prev.includes(id) ? prev.filter((favId) => favId !== id) : [...prev, id]))
  }, [])

  const value = useMemo(
    () => ({ theme, users, selectedUserId, favoriteIds, toggleTheme, selectUser, toggleFavorite }),
    [theme, users, selectedUserId, favoriteIds, toggleTheme, selectUser, toggleFavorite],
  )

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>
}

export default AppProvider
