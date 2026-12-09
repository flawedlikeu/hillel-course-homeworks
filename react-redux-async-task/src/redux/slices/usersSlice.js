import { createSelector, createSlice } from '@reduxjs/toolkit'
import { fetchUsers } from '../asyncActions/fetchUsers.js'

const usersSlice = createSlice({
  name: 'users',
  initialState: {
    list: [],
    status: 'idle',
    error: null,
    selectedId: null,
    favoriteIds: [],
  },
  reducers: {
    selectUser(state, action) {
      state.selectedId = action.payload
    },
    toggleFavorite(state, action) {
      const id = action.payload
      const index = state.favoriteIds.indexOf(id)
      if (index === -1) {
        state.favoriteIds.push(id)
      } else {
        state.favoriteIds.splice(index, 1)
      }
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchUsers.pending, (state) => {
        state.status = 'loading'
        state.error = null
      })
      .addCase(fetchUsers.fulfilled, (state, action) => {
        state.status = 'succeeded'
        state.list = action.payload
        const ids = action.payload.map(({ id }) => id)
        state.favoriteIds = state.favoriteIds.filter((id) => ids.includes(id))
        if (!ids.includes(state.selectedId)) {
          state.selectedId = ids[0] ?? null
        }
      })
      .addCase(fetchUsers.rejected, (state, action) => {
        state.status = 'failed'
        state.error = action.payload ?? action.error.message
      })
  },
  selectors: {
    selectUsers: (state) => state.list,
    selectUsersStatus: (state) => state.status,
    selectUsersError: (state) => state.error,
    selectSelectedUserId: (state) => state.selectedId,
    selectFavoriteIds: (state) => state.favoriteIds,
    selectUsersCount: (state) => state.list.length,
    selectFavoritesCount: (state) => state.favoriteIds.length,
    selectUserById: (state, id) => state.list.find((user) => user.id === id),
    selectIsFavorite: (state, id) => state.favoriteIds.includes(id),
  },
})

export const { selectUser, toggleFavorite } = usersSlice.actions
export const {
  selectUsers,
  selectUsersStatus,
  selectUsersError,
  selectSelectedUserId,
  selectFavoriteIds,
  selectUsersCount,
  selectFavoritesCount,
  selectUserById,
  selectIsFavorite,
} = usersSlice.selectors

export const selectUserIds = createSelector([selectUsers], (users) => users.map(({ id }) => id))

export const selectSelectedUser = createSelector(
  [selectUsers, selectSelectedUserId],
  (users, selectedId) => users.find(({ id }) => id === selectedId),
)

export default usersSlice
