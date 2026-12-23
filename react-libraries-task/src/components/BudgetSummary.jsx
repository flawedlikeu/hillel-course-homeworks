import { useState } from 'react'
import { formatMoney } from '../utils/format.js'

function BudgetSummary({ total, limit, onLimitChange }) {
  const [draft, setDraft] = useState(String(limit))
  const left = limit - total
  const isOver = left < 0

  const saveLimit = () => {
    const nextLimit = Math.round(Number(draft))
    if (Number.isFinite(nextLimit) && nextLimit > 0) {
      setDraft(String(nextLimit))
      onLimitChange(nextLimit)
    } else {
      setDraft(String(limit))
    }
  }

  const handleSubmit = (event) => {
    event.preventDefault()
    saveLimit()
  }

  return (
    <section className="summary" aria-label="This month">
      <div className="summary__item">
        <span className="summary__label">Spent this month</span>
        <strong className="summary__value">{formatMoney(total)}</strong>
      </div>
      <div className="summary__item">
        <span className="summary__label">{isOver ? 'Over the limit' : 'Left'}</span>
        <strong className={isOver ? 'summary__value summary__value--over' : 'summary__value'}>
          {formatMoney(Math.abs(left))}
        </strong>
      </div>
      <form className="summary__item" onSubmit={handleSubmit}>
        <label className="summary__label" htmlFor="limit">
          Monthly limit, ₴
        </label>
        <input
          className="control summary__limit"
          id="limit"
          type="number"
          min="1"
          value={draft}
          onChange={(event) => setDraft(event.target.value)}
          onBlur={saveLimit}
        />
      </form>
      <progress
        className={isOver ? 'summary__progress summary__progress--over' : 'summary__progress'}
        max={limit}
        value={Math.min(total, limit)}
        aria-label="Share of the monthly limit spent"
      />
    </section>
  )
}

export default BudgetSummary
