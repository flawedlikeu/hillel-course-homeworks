import { useEffect } from 'react'
import { FaClock } from 'react-icons/fa6'
import { useIdleTimer } from 'react-idle-timer'
import { formatCountdown } from '../utils/format.js'
import { useCountdown } from '../utils/hooks.js'
import { hideIdleWarning, showIdleWarning } from '../utils/notify.jsx'

const WARNING_TIME = 10000
const THROTTLE = 500

function SessionTimer({ timeout, onIdle }) {
  const { activate, getRemainingTime, isPrompted } = useIdleTimer({
    timeout,
    promptBeforeIdle: WARNING_TIME,
    throttle: THROTTLE,
    onPrompt: () => showIdleWarning({ getRemainingTime, onStay: stay }),
    onAction: () => {
      if (isPrompted()) stay()
    },
    onIdle,
  })
  const remaining = useCountdown(getRemainingTime)

  function stay() {
    activate()
    hideIdleWarning()
  }

  useEffect(() => hideIdleWarning, [])

  return (
    <span className="session-timer">
      <FaClock aria-hidden="true" />
      Locks in {formatCountdown(remaining ?? timeout)}
    </span>
  )
}

export default SessionTimer
