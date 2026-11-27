import { useEffect, useState } from 'react'
import StatelessCounterDisplay from './StatelessCounterDisplay.jsx'

const STEPS = [1, 5, 10]

const readSavedCount = (storageKey) => Number(localStorage.getItem(storageKey)) || 0

function StatefulCounter({ storageKey }) {
  const [count, setCount] = useState(() => readSavedCount(storageKey))
  const [step, setStep] = useState(STEPS[0])

  useEffect(() => {
    localStorage.setItem(storageKey, String(count))
  }, [storageKey, count])

  const increment = () => setCount((prev) => prev + step)
  const decrement = () => setCount((prev) => prev - step)
  const reset = () => setCount(0)

  return (
    <section className="card">
      <h2>Function component (hooks)</h2>
      <StatelessCounterDisplay title="useState + useEffect" count={count} step={step} />
      <div className="steps">
        {STEPS.map((value) => (
          <button
            key={value}
            type="button"
            className={value === step ? 'chip chip--active' : 'chip'}
            onClick={() => setStep(value)}
          >
            ×{value}
          </button>
        ))}
      </div>
      <div className="controls">
        <button type="button" className="button" onClick={decrement}>−</button>
        <button type="button" className="button button--ghost" onClick={reset}>Reset</button>
        <button type="button" className="button" onClick={increment}>+</button>
      </div>
    </section>
  )
}

export default StatefulCounter
