import { useState } from 'react'
import Controls from './components/Controls.jsx'
import MemoPanel from './components/MemoPanel.jsx'
import PlainPanel from './components/PlainPanel.jsx'

function App() {
  const [query, setQuery] = useState('')
  const [sortBy, setSortBy] = useState('score')
  const [note, setNote] = useState('')
  const [resetKey, setResetKey] = useState(0)

  return (
    <div className="app">
      <header className="header">
        <h1 className="header__title">Memoization in React</h1>
        <p className="header__lead">
          Two copies of the same product list. Each product gets a deliberately slow score. Type in
          Notes or star a product and compare the counters of the two panels.
        </p>
      </header>

      <Controls
        query={query}
        onQueryChange={setQuery}
        sortBy={sortBy}
        onSortChange={setSortBy}
        note={note}
        onNoteChange={setNote}
        onReset={() => setResetKey((prev) => prev + 1)}
      />

      <main className="panels">
        <PlainPanel key={`plain-${resetKey}`} query={query} sortBy={sortBy} />
        <MemoPanel key={`memo-${resetKey}`} query={query} sortBy={sortBy} />
      </main>
    </div>
  )
}

export default App
