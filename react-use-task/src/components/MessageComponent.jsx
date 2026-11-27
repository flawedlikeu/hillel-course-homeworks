import { use } from 'react'

function MessageComponent({ messagePromise }) {
  const { text, receivedAt } = use(messagePromise)

  return (
    <div className="message">
      <p className="message__text">{text}</p>
      <p className="message__meta">Received at {receivedAt}</p>
    </div>
  )
}

export default MessageComponent
