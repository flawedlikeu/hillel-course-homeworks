import { useEffect } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { selectTheme } from './redux/slices/themeSlice.js'
import { fetchUsers } from './redux/asyncActions/fetchUsers.js'
import Header from './components/Header.jsx'
import Dashboard from './components/Dashboard.jsx'

function App() {
  const theme = useSelector(selectTheme)
  const dispatch = useDispatch()

  useEffect(() => {
    document.documentElement.dataset.theme = theme
  }, [theme])

  useEffect(() => {
    dispatch(fetchUsers())
  }, [dispatch])

  return (
    <div className="app">
      <Header />
      <Dashboard />
    </div>
  )
}

export default App
