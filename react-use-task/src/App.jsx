import { Suspense, useState } from 'react'
import MessageComponent from './components/MessageComponent.jsx'
import ErrorBoundary from './components/ErrorBoundary.jsx'
import LoadingFallback from './components/LoadingFallback.jsx'
import { fetchMessage } from './api/fetchMessage.js'

function App() {
  const [request, setRequest] = useState(() => ({ id: 0, promise: fetchMessage() }))

  const load = (options) => {
    const promise = fetchMessage(options)
    setRequest((prev) => ({ id: prev.id + 1, promise }))
  }
  const loadMessage = () => load()
  const loadWithError = () => load({ shouldFail: true })

  return (
    <main className="app">
      <header>
        <h1>React use() + Suspense</h1>
        <p className="lead">
          The message comes from a Promise that resolves after 1.5&nbsp;s. MessageComponent reads it
          with <code>use()</code>, Suspense shows the fallback, and an Error Boundary catches rejections.
        </p>
      </header>

      <section className="card">
        <ErrorBoundary key={request.id} onRetry={loadMessage}>
          <Suspense fallback={<LoadingFallback text="Loading message…" />}>
            <MessageComponent messagePromise={request.promise} />
          </Suspense>
        </ErrorBoundary>

        <div className="controls">
          <button className="button" type="button" onClick={loadMessage}>
            Load new message
          </button>
          <button className="button button--ghost" type="button" onClick={loadWithError}>
            Simulate error
          </button>
        </div>
      </section>
    </main>
  )
}

export default App
