import { useState } from 'react'
import SubmittedData from './SubmittedData.jsx'

const INITIAL_VALUES = { name: '', email: '', role: 'student', subscribe: false }
const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

const validate = ({ name, email }) => {
  const errors = {}
  if (name.trim().length < 2) errors.name = 'Name must be at least 2 characters'
  if (!EMAIL_PATTERN.test(email)) errors.email = 'Enter a valid email'
  return errors
}

function ControlledForm() {
  const [values, setValues] = useState(INITIAL_VALUES)
  const [touched, setTouched] = useState({})
  const [submitted, setSubmitted] = useState(null)

  const errors = validate(values)
  const isValid = Object.keys(errors).length === 0

  const handleChange = (event) => {
    const { name, value, type, checked } = event.target
    setValues((prev) => ({ ...prev, [name]: type === 'checkbox' ? checked : value }))
  }

  const handleBlur = (event) => {
    const { name } = event.target
    setTouched((prev) => ({ ...prev, [name]: true }))
  }

  const handleSubmit = (event) => {
    event.preventDefault()
    if (!isValid) return
    setSubmitted(values)
    setValues(INITIAL_VALUES)
    setTouched({})
  }

  return (
    <section className="card">
      <h2>ControlledForm</h2>
      <p className="note">Values live in useState and are validated as you type.</p>
      <form className="form" onSubmit={handleSubmit} noValidate>
        <label className="field">
          <span className="field__label">Name</span>
          <input
            className="field__input"
            name="name"
            value={values.name}
            onChange={handleChange}
            onBlur={handleBlur}
            placeholder="Jane Doe"
          />
          {touched.name && errors.name && <span className="field__error">{errors.name}</span>}
        </label>

        <label className="field">
          <span className="field__label">Email</span>
          <input
            className="field__input"
            name="email"
            type="email"
            value={values.email}
            onChange={handleChange}
            onBlur={handleBlur}
            placeholder="jane@example.com"
          />
          {touched.email && errors.email && <span className="field__error">{errors.email}</span>}
        </label>

        <label className="field">
          <span className="field__label">Role</span>
          <select className="field__input" name="role" value={values.role} onChange={handleChange}>
            <option value="student">Student</option>
            <option value="mentor">Mentor</option>
            <option value="guest">Guest</option>
          </select>
        </label>

        <label className="checkbox">
          <input
            name="subscribe"
            type="checkbox"
            checked={values.subscribe}
            onChange={handleChange}
          />
          Subscribe to updates
        </label>

        <p className="live">
          Live preview: {values.name || '—'} · {values.email || '—'} · {values.role}
        </p>

        <button className="button" type="submit" disabled={!isValid}>
          Submit
        </button>
      </form>
      <SubmittedData data={submitted} />
    </section>
  )
}

export default ControlledForm
