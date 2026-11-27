import { useRef, useState } from 'react'
import SubmittedData from './SubmittedData.jsx'

function UncontrolledForm() {
  const formRef = useRef(null)
  const nameRef = useRef(null)
  const messageRef = useRef(null)
  const [submitted, setSubmitted] = useState(null)

  const handleSubmit = (event) => {
    event.preventDefault()
    setSubmitted({
      name: nameRef.current.value.trim(),
      message: messageRef.current.value.trim(),
    })
    formRef.current.reset()
    nameRef.current.focus()
  }

  return (
    <section className="card">
      <h2>UncontrolledForm</h2>
      <p className="note">The DOM keeps the values; useRef reads them only on submit.</p>
      <form className="form" ref={formRef} onSubmit={handleSubmit}>
        <label className="field">
          <span className="field__label">Name</span>
          <input className="field__input" ref={nameRef} defaultValue="" placeholder="Your name" required />
        </label>

        <label className="field">
          <span className="field__label">Message</span>
          <textarea
            className="field__input"
            ref={messageRef}
            rows={3}
            placeholder="Write something"
            required
          />
        </label>

        <button className="button" type="submit">
          Send
        </button>
      </form>
      <SubmittedData data={submitted} />
    </section>
  )
}

export default UncontrolledForm
