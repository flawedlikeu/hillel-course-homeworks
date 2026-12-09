function StatusMessage({ type = 'loading', children, onRetry }) {
  const isError = type === 'error'

  return (
    <div className={isError ? 'status status--error' : 'status'} role={isError ? 'alert' : 'status'}>
      <p className="status__text">{children}</p>
      {isError && onRetry && (
        <button className="button" type="button" onClick={onRetry}>
          Try again
        </button>
      )}
    </div>
  )
}

export default StatusMessage
