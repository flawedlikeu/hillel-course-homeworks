import { useState } from 'react'
import { useNavigate } from 'react-router'

function Contact() {
  const navigate = useNavigate()
  const [name, setName] = useState('')
  const [message, setMessage] = useState('')

  const handleSubmit = (event) => {
    event.preventDefault()
    navigate('/', { state: { sender: name.trim() } })
  }

  const isValid = name.trim() !== '' && message.trim() !== ''

  return (
    <section className="page">
      <h1>Це контактна сторінка</h1>
      <p>Напишіть нам. Після відправки useNavigate поверне вас на головну.</p>
      <form className="form" onSubmit={handleSubmit}>
        <label className="field">
          <span className="field__label">Ім'я</span>
          <input
            className="field__input"
            value={name}
            onChange={(event) => setName(event.target.value)}
            placeholder="Ваше ім'я"
          />
        </label>
        <label className="field">
          <span className="field__label">Повідомлення</span>
          <textarea
            className="field__input"
            rows={4}
            value={message}
            onChange={(event) => setMessage(event.target.value)}
            placeholder="Ваше повідомлення"
          />
        </label>
        <button className="button" type="submit" disabled={!isValid}>
          Надіслати
        </button>
      </form>
    </section>
  )
}

export default Contact
