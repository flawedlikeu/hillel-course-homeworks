import { memo, useContext } from 'react'
import { AppContext } from '../context/AppContext.jsx'

function UserStats() {
  const { users, selectedUserId, theme } = useContext(AppContext)
  const user = users.find(({ id }) => id === selectedUserId)

  if (!user) return null

  return (
    <dl className="stats">
      <dt>City</dt>
      <dd>{user.city}</dd>
      <dt>Projects</dt>
      <dd>{user.projects}</dd>
      <dt>Theme</dt>
      <dd>{theme}</dd>
    </dl>
  )
}

export default memo(UserStats)
