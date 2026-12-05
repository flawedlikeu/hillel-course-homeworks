import { useEffect } from 'react'
import { useSelector } from 'react-redux'
import { selectTheme } from './redux/slices/themeSlice.js'
import Header from './components/Header.jsx'
import Dashboard from './components/Dashboard.jsx'

function App() {
  const theme = useSelector(selectTheme)

  useEffect(() => {
    document.documentElement.dataset.theme = theme
  }, [theme])

  return (
    <div className="app">
      <Header />
      <Dashboard />
    </div>
  )
}

export default App
