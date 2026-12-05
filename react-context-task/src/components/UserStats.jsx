import { memo, useContext } from 'react'
import { AppContext } from '../context/AppContext.jsx'

function UserStats() {
  const { users, selectedUserId, theme } = useContext(AppContext)
  const user = users.find(({ id }) => id === selectedUserId)

  if (!user) return null

  return (
    <dl className="stats">
      <div>
        <dt>City</dt>
        <dd>{user.city}</dd>
      </div>
      <div>
        <dt>Projects</dt>
        <dd>{user.projects}</dd>
      </div>
      <div>
        <dt>Theme</dt>
        <dd>{theme}</dd>
      </div>
    </dl>
  )
}

export default memo(UserStats)
