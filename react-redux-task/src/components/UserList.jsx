import { memo } from 'react'
import { useSelector } from 'react-redux'
import { selectUserIds } from '../redux/slices/usersSlice.js'
import UserListItem from './UserListItem.jsx'

function UserList() {
  const userIds = useSelector(selectUserIds)

  return (
    <section className="panel">
      <h2 className="panel__label">People</h2>
      <ol className="user-list">
        {userIds.map((id) => (
          <UserListItem key={id} userId={id} />
        ))}
      </ol>
    </section>
  )
}

export default memo(UserList)
