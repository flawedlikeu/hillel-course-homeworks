import { useEffect, useState } from 'react'
import axios from 'axios'
import { fetchUserWithPosts, getErrorMessage } from '../api/usersApi.js'

function DataFetcher({ userId }) {
  const [data, setData] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  useEffect(() => {
    const controller = new AbortController()

    const loadData = async () => {
      setLoading(true)
      setError(null)
      try {
        const result = await fetchUserWithPosts(userId, controller.signal)
        setData(result)
      } catch (err) {
        if (axios.isCancel(err)) return
        setData(null)
        setError(getErrorMessage(err))
      } finally {
        if (!controller.signal.aborted) setLoading(false)
      }
    }

    loadData()

    return () => controller.abort()
  }, [userId])

  if (loading) {
    return <p className="state" role="status">Завантаження даних...</p>
  }

  if (error) {
    return (
      <p className="state state--error" role="alert">
        Помилка завантаження: {error}
      </p>
    )
  }

  if (!data) return null

  const { user, posts } = data
  const { name, username, email, phone, website, company, address } = user

  return (
    <article className="profile">
      <header className="profile__header">
        <h2>{name}</h2>
        <span className="profile__username">@{username}</span>
      </header>

      <dl className="profile__details">
        <dt>Email</dt>
        <dd>{email}</dd>
        <dt>Phone</dt>
        <dd>{phone}</dd>
        <dt>Website</dt>
        <dd>{website}</dd>
        <dt>Company</dt>
        <dd>{company.name}</dd>
        <dt>City</dt>
        <dd>{address.city}</dd>
      </dl>

      <h3>Latest posts</h3>
      <ul className="posts">
        {posts.map(({ id, title, body }) => (
          <li key={id} className="posts__item">
            <p className="posts__title">{title}</p>
            <p className="posts__body">{body}</p>
          </li>
        ))}
      </ul>
    </article>
  )
}

export default DataFetcher
