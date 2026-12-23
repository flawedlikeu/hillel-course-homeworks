import { formatCountdown } from '../utils/format.js'
import { useCountdown } from '../utils/hooks.js'
import Button from './Button.jsx'

function IdleWarning({ getRemainingTime, onStay }) {
  const remaining = useCountdown(getRemainingTime)

  return (
    <div className="toast-content">
      <span>
        Are you still here? Locking in {remaining === null ? '…' : formatCountdown(remaining)}
      </span>
      <Button variant="secondary" onClick={onStay}>
        I&apos;m here
      </Button>
    </div>
  )
}

export default IdleWarning
