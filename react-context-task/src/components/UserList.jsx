import { memo, useContext } from 'react'
import { AppContext } from '../context/AppContext.jsx'
import UserListItem from './UserListItem.jsx'

function UserList() {
  const { users } = useContext(AppContext)

  return (
    <section className="card">
      <h2>Users</h2>
      <ul className="user-list">
        {users.map(({ id }) => (
          <UserListItem key={id} userId={id} />
        ))}
      </ul>
    </section>
  )
}

export default memo(UserList)
