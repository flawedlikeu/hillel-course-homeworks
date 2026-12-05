import AppProvider from './context/AppProvider.jsx'
import Header from './components/Header.jsx'
import Dashboard from './components/Dashboard.jsx'

function App() {
  return (
    <AppProvider>
      <div className="app">
        <Header />
        <Dashboard />
      </div>
    </AppProvider>
  )
}

export default App
