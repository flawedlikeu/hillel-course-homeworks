import { memo } from 'react'
import { useSelector } from 'react-redux'
import { selectTheme } from '../redux/slices/themeSlice.js'
import { selectSelectedUser } from '../redux/slices/usersSlice.js'

function UserStats() {
  const user = useSelector(selectSelectedUser)
  const theme = useSelector(selectTheme)

  if (!user) return null

  return (
    <dl className="stats">
      <dt>City</dt>
      <dd>{user.city}</dd>
      <dt>Company</dt>
      <dd>{user.company}</dd>
      <dt>Email</dt>
      <dd>{user.email.toLowerCase()}</dd>
      <dt>Theme</dt>
      <dd>{theme}</dd>
    </dl>
  )
}

export default memo(UserStats)
