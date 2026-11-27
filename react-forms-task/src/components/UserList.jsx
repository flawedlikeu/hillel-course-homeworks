import { useEffect, useState } from 'react'

const USERS_URL = 'https://jsonplaceholder.typicode.com/users'

function UserList() {
  const [users, setUsers] = useState([])
  const [status, setStatus] = useState('loading')
  const [error, setError] = useState(null)
  const [reloadKey, setReloadKey] = useState(0)

  useEffect(() => {
    const controller = new AbortController()

    const loadUsers = async () => {
      setStatus('loading')
      setError(null)
      try {
        const response = await fetch(USERS_URL, { signal: controller.signal })
        if (!response.ok) throw new Error(`Request failed with status ${response.status}`)
        const data = await response.json()
        setUsers(data)
        setStatus('success')
      } catch (err) {
        if (err.name === 'AbortError') return
        setError(err.message)
        setStatus('error')
      }
    }

    loadUsers()

    return () => controller.abort()
  }, [reloadKey])

  const reload = () => setReloadKey((prev) => prev + 1)

  return (
    <section className="card">
      <div className="card__header">
        <h2>UserList</h2>
        <button className="button button--ghost" type="button" onClick={reload} disabled={status === 'loading'}>
          Reload
        </button>
      </div>
      <p className="note">Fetched with useEffect + async/await from JSONPlaceholder.</p>

      {status === 'loading' && <p className="state">Loading users…</p>}

      {status === 'error' && (
        <p className="state state--error">Could not load users: {error}</p>
      )}

      {status === 'success' && (
        <ul className="users">
          {users.map(({ id, name, email, company }) => (
            <li key={id} className="users__item">
              <span className="users__name">{name}</span>
              <span className="users__meta">
                {email} · {company.name}
              </span>
            </li>
          ))}
        </ul>
      )}
    </section>
  )
}

export default UserList
