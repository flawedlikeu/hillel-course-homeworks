import { combineSlices, configureStore } from '@reduxjs/toolkit'
import themeSlice from './slices/themeSlice.js'
import usersSlice from './slices/usersSlice.js'
import postsSlice from './slices/postsSlice.js'

const rootReducer = combineSlices(themeSlice, usersSlice, postsSlice)

export const store = configureStore({
  reducer: rootReducer,
})
