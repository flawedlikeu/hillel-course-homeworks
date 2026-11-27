import { Component } from 'react'

class ErrorBoundary extends Component {
  state = { error: null }

  static getDerivedStateFromError(error) {
    return { error }
  }

  render() {
    const { error } = this.state
    const { children, onRetry } = this.props

    if (error) {
      return (
        <div className="error" role="alert">
          <p className="error__text">Something went wrong: {error.message}</p>
          {onRetry && (
            <button className="button button--ghost" type="button" onClick={onRetry}>
              Try again
            </button>
          )}
        </div>
      )
    }

    return children
  }
}

export default ErrorBoundary
