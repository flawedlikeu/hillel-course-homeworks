function LoadingFallback({ text = 'Loading…' }) {
  return (
    <div className="loading" role="status">
      <span className="loading__spinner" aria-hidden="true" />
      {text}
    </div>
  )
}

export default LoadingFallback
