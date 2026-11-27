function StatelessCounterDisplay({ title, count, step }) {
  const parity = count % 2 === 0 ? 'even' : 'odd'

  return (
    <div className="display">
      <p className="display__title">{title}</p>
      <p className="display__count">{count}</p>
      <p className="display__meta">
        step {step} · {parity}
      </p>
    </div>
  )
}

export default StatelessCounterDisplay
