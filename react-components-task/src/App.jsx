import { useState } from 'react'
import Button from './components/Button.jsx'
import Input from './components/Input.jsx'

const INITIAL_FORM = { username: '', password: '' }

function App() {
  const [form, setForm] = useState(INITIAL_FORM)
  const [clicks, setClicks] = useState(0)
  const [submitted, setSubmitted] = useState(null)

  const handleChange = (event) => {
    const { id, value } = event.target
    setForm((prev) => ({ ...prev, [id]: value }))
  }

  const handleSubmit = (event) => {
    event.preventDefault()
    setSubmitted(form.username)
    setForm(INITIAL_FORM)
  }

  const handleCount = () => setClicks((prev) => prev + 1)

  const isFormEmpty = !form.username || !form.password

  return (
    <main className="app">
      <h1>React Components</h1>

      <section className="card">
        <h2>Input + Button (submit)</h2>
        <form className="form" onSubmit={handleSubmit}>
          <Input
            id="username"
            label="Username"
            type="text"
            placeholder="Enter your username"
            value={form.username}
            onChange={handleChange}
          />
          <Input
            id="password"
            label="Password"
            type="password"
            placeholder="Enter your password"
            value={form.password}
            onChange={handleChange}
          />
          <Button text="Sign in" type="submit" disabled={isFormEmpty} />
        </form>
        <p className="hint">
          Typing: <strong>{form.username || '—'}</strong> · password length:{' '}
          <strong>{form.password.length}</strong>
        </p>
        {submitted && <p className="success">Welcome, {submitted}!</p>}
      </section>

      <section className="card">
        <h2>Button (onClick)</h2>
        <Button text={`Clicked ${clicks} times`} type="button" onClick={handleCount} />
      </section>
    </main>
  )
}

export default App
