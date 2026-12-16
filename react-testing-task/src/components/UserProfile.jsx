import { useEffect, useState } from 'react'
import { fetchUser } from '../api/users.js'

function UserProfile({ userId = 1 }) {
  const [user, setUser] = useState(null)
  const [status, setStatus] = useState('loading')
  const [error, setError] = useState(null)
  const [attempt, setAttempt] = useState(0)

  useEffect(() => {
    const controller = new AbortController()

    const loadUser = async () => {
      setStatus('loading')
      setError(null)
      try {
        const data = await fetchUser(userId, { signal: controller.signal })
        setUser(data)
        setStatus('success')
      } catch (err) {
        if (controller.signal.aborted) return
        setError(err.message)
        setStatus('error')
      }
    }

    loadUser()

    return () => controller.abort()
  }, [userId, attempt])

  if (status === 'loading') {
    return (
      <p className="profile__state" role="status">
        Loading user…
      </p>
    )
  }

  if (status === 'error') {
    return (
      <div className="profile__state profile__state--error" role="alert">
        <p>Could not load the user: {error}</p>
        <button className="button" type="button" onClick={() => setAttempt((prev) => prev + 1)}>
          Try again
        </button>
      </div>
    )
  }

  const { name, username, email, phone, website, address, company } = user

  return (
    <article className="profile">
      <h2 className="profile__name">{name}</h2>
      <p className="profile__username">@{username}</p>
      <dl className="profile__details">
        <dt>Email</dt>
        <dd>
          <a href={`mailto:${email}`}>{email.toLowerCase()}</a>
        </dd>
        <dt>Phone</dt>
        <dd>{phone}</dd>
        <dt>Website</dt>
        <dd>{website}</dd>
        <dt>City</dt>
        <dd>{address.city}</dd>
        <dt>Company</dt>
        <dd>{company.name}</dd>
      </dl>
    </article>
  )
}

export default UserProfile
