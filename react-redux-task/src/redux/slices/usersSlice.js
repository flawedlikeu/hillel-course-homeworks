import { createSelector, createSlice } from '@reduxjs/toolkit'
import { INITIAL_USERS } from '../../data/users.js'

const usersSlice = createSlice({
  name: 'users',
  initialState: {
    list: INITIAL_USERS,
    selectedId: INITIAL_USERS[0].id,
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
  selectors: {
    selectUsers: (state) => state.list,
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
  selectSelectedUserId,
  selectFavoriteIds,
  selectUsersCount,
  selectFavoritesCount,
  selectUserById,
  selectIsFavorite,
} = usersSlice.selectors

export const selectUserIds = createSelector([selectUsers], (users) => users.map(({ id }) => id))

export const selectSelectedUser = createSelector([selectUsers, selectSelectedUserId], (users, selectedId) =>
  users.find(({ id }) => id === selectedId),
)

export default usersSlice
