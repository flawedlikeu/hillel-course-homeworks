import { combineSlices, configureStore } from '@reduxjs/toolkit'
import themeSlice from './slices/themeSlice.js'
import usersSlice from './slices/usersSlice.js'

const rootReducer = combineSlices(themeSlice, usersSlice)

export const store = configureStore({
  reducer: rootReducer,
})
