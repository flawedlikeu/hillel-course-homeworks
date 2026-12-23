import { FaLock, FaLockOpen } from 'react-icons/fa6'
import Button from './Button.jsx'

function LockScreen({ onUnlock }) {
  return (
    <main className="lock-screen">
      <FaLock className="lock-screen__icon" aria-hidden="true" />
      <h1 className="lock-screen__title">Budget is hidden</h1>
      <p className="lock-screen__text">
        The page was locked so that nobody sees your expenses while you are away.
      </p>
      <Button icon={FaLockOpen} onClick={onUnlock} autoFocus>
        Show my budget
      </Button>
    </main>
  )
}

export default LockScreen
