import StatefulCounter from './components/StatefulCounter.jsx'
import ClassCounter from './components/ClassCounter.jsx'

function App() {
  return (
    <main className="app">
      <header>
        <h1>Stateful vs Stateless</h1>
        <p className="lead">
          Both counters keep their own state and pass it to the same stateless display component.
          Values are saved to localStorage, so they survive a page reload.
        </p>
      </header>
      <StatefulCounter storageKey="counter:function" />
      <ClassCounter storageKey="counter:class" />
    </main>
  )
}

export default App
