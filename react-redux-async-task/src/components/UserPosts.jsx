import { memo, useEffect } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { fetchUserPosts } from '../redux/asyncActions/fetchUserPosts.js'
import { selectPostsByUser } from '../redux/slices/postsSlice.js'
import StatusMessage from './StatusMessage.jsx'

const VISIBLE_POSTS = 5

function UserPosts({ userId }) {
  const { status, items, error } = useSelector((state) => selectPostsByUser(state, userId))
  const dispatch = useDispatch()

  useEffect(() => {
    dispatch(fetchUserPosts(userId))
  }, [dispatch, userId])

  const retry = () => dispatch(fetchUserPosts(userId))

  return (
    <section className="posts" aria-live="polite">
      <h3 className="posts__title">
        Posts{status === 'succeeded' ? ` (${items.length})` : ''}
      </h3>

      {(status === 'idle' || status === 'loading') && <StatusMessage>Loading posts…</StatusMessage>}

      {status === 'failed' && (
        <StatusMessage type="error" onRetry={retry}>
          Could not load posts: {error}
        </StatusMessage>
      )}

      {status === 'succeeded' && (
        <ul className="posts__list">
          {items.slice(0, VISIBLE_POSTS).map(({ id, title }) => (
            <li className="posts__item" key={id}>
              {title}
            </li>
          ))}
        </ul>
      )}
    </section>
  )
}

export default memo(UserPosts)
