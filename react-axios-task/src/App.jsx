import { useState } from 'react'
import DataFetcher from './components/DataFetcher.jsx'
import UserSwitcher from './components/UserSwitcher.jsx'

function App() {
  const [userId, setUserId] = useState(1)

  return (
    <main className="app">
      <header>
        <h1>Axios Data Fetcher</h1>
        <p className="lead">
          DataFetcher loads a user and their posts from JSONPlaceholder with axios inside useEffect.
          Changing the user id triggers a new request. Pick #999 to see the error state.
        </p>
      </header>

      <UserSwitcher userId={userId} onChange={setUserId} />

      <section className="card">
        <DataFetcher userId={userId} />
      </section>
    </main>
  )
}

export default App
