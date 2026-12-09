import { createSlice } from '@reduxjs/toolkit'
import { fetchUserPosts } from '../asyncActions/fetchUserPosts.js'

const EMPTY_ENTRY = { status: 'idle', items: [], error: null }

const postsSlice = createSlice({
  name: 'posts',
  initialState: {
    byUserId: {},
  },
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchUserPosts.pending, (state, action) => {
        state.byUserId[action.meta.arg] = { status: 'loading', items: [], error: null }
      })
      .addCase(fetchUserPosts.fulfilled, (state, action) => {
        state.byUserId[action.meta.arg] = { status: 'succeeded', items: action.payload, error: null }
      })
      .addCase(fetchUserPosts.rejected, (state, action) => {
        state.byUserId[action.meta.arg] = {
          status: 'failed',
          items: [],
          error: action.payload ?? action.error.message,
        }
      })
  },
  selectors: {
    selectPostsByUser: (state, userId) => state.byUserId[userId] ?? EMPTY_ENTRY,
  },
})

export const { selectPostsByUser } = postsSlice.selectors
export default postsSlice
