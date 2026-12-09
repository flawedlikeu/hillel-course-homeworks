import { createAsyncThunk } from '@reduxjs/toolkit'
import { request } from '../../api/jsonPlaceholder.js'

export const fetchUserPosts = createAsyncThunk(
  'posts/fetchUserPosts',
  async (userId, { signal, rejectWithValue }) => {
    try {
      const posts = await request(`/posts?userId=${userId}`, { signal })
      return posts.map(({ id, title }) => ({ id, title }))
    } catch (error) {
      return rejectWithValue(error.message)
    }
  },
  {
    condition: (userId, { getState }) => {
      const entry = getState().posts.byUserId[userId]
      return !entry || entry.status === 'failed'
    },
  },
)
