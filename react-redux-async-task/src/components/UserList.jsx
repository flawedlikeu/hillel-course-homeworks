import { memo } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { fetchUsers } from '../redux/asyncActions/fetchUsers.js'
import {
  selectUserIds,
  selectUsersError,
  selectUsersStatus,
} from '../redux/slices/usersSlice.js'
import StatusMessage from './StatusMessage.jsx'
import UserListItem from './UserListItem.jsx'

function UserList() {
  const userIds = useSelector(selectUserIds)
  const status = useSelector(selectUsersStatus)
  const error = useSelector(selectUsersError)
  const dispatch = useDispatch()

  const isLoading = status === 'loading'
  const reload = () => dispatch(fetchUsers({ force: true }))

  return (
    <section className="panel">
      <div className="panel__header">
        <h2 className="panel__label">People</h2>
        <button className="link-button" type="button" onClick={reload} disabled={isLoading}>
          {isLoading ? 'Loading…' : 'Refresh'}
        </button>
      </div>

      {status === 'failed' && (
        <StatusMessage type="error" onRetry={reload}>
          Could not load people: {error}
        </StatusMessage>
      )}

      {isLoading && userIds.length === 0 && <StatusMessage>Loading people…</StatusMessage>}

      {userIds.length > 0 && (
        <ol className={isLoading ? 'user-list user-list--refreshing' : 'user-list'}>
          {userIds.map((id) => (
            <UserListItem key={id} userId={id} />
          ))}
        </ol>
      )}
    </section>
  )
}

export default memo(UserList)
