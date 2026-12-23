import { FaLock, FaWallet } from 'react-icons/fa6'
import Button from './Button.jsx'
import SessionTimer from './SessionTimer.jsx'

const TIMEOUT_OPTIONS = [
  { value: 20000, label: '20 seconds' },
  { value: 60000, label: '1 minute' },
  { value: 300000, label: '5 minutes' },
]

function Header({ timeout, onTimeoutChange, onLock }) {
  return (
    <header className="header">
      <h1 className="header__title">
        <FaWallet aria-hidden="true" />
        Pocket Budget
      </h1>
      <div className="header__session">
        <SessionTimer key={timeout} timeout={timeout} onIdle={onLock} />
        <label className="header__timeout">
          Auto-lock after
          <select
            className="control"
            value={timeout}
            onChange={(event) => onTimeoutChange(Number(event.target.value))}
          >
            {TIMEOUT_OPTIONS.map(({ value, label }) => (
              <option key={value} value={value}>
                {label}
              </option>
            ))}
          </select>
        </label>
        <Button variant="secondary" icon={FaLock} onClick={onLock}>
          Lock
        </Button>
      </div>
    </header>
  )
}

export default Header
