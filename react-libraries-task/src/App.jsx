import { useState } from 'react'
import { ToastContainer } from 'react-toastify'
import Dashboard from './components/Dashboard.jsx'
import Header from './components/Header.jsx'
import LockScreen from './components/LockScreen.jsx'
import { useLocalStorage } from './utils/hooks.js'
import { clearNotifications, notifyUnlocked } from './utils/notify.jsx'

const DEFAULT_TIMEOUT = 60000

function App() {
  const [isLocked, setIsLocked] = useState(false)
  const [timeout, setTimeoutValue] = useLocalStorage('budget-timeout', () => DEFAULT_TIMEOUT)

  const handleLock = () => {
    clearNotifications()
    setIsLocked(true)
  }

  const handleUnlock = () => {
    setIsLocked(false)
    notifyUnlocked()
  }

  return (
    <>
      {isLocked ? (
        <LockScreen onUnlock={handleUnlock} />
      ) : (
        <div className="app">
          <Header timeout={timeout} onTimeoutChange={setTimeoutValue} onLock={handleLock} />
          <Dashboard />
        </div>
      )}
      <ToastContainer position="bottom-right" autoClose={4000} />
    </>
  )
}

export default App
