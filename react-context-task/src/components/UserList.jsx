import { memo, useContext } from 'react'
import { AppContext } from '../context/AppContext.jsx'
import UserListItem from './UserListItem.jsx'

function UserList() {
  const { users } = useContext(AppContext)

  return (
    <section className="panel">
      <h2 className="panel__label">People</h2>
      <ol className="user-list">
        {users.map(({ id }) => (
          <UserListItem key={id} userId={id} />
        ))}
      </ol>
    </section>
  )
}

export default memo(UserList)
