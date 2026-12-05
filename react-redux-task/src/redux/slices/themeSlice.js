import { createSlice } from '@reduxjs/toolkit'

const themeSlice = createSlice({
  name: 'theme',
  initialState: { mode: 'light' },
  reducers: {
    toggleTheme(state) {
      state.mode = state.mode === 'light' ? 'dark' : 'light'
    },
  },
  selectors: {
    selectTheme: (state) => state.mode,
  },
})

export const { toggleTheme } = themeSlice.actions
export const { selectTheme } = themeSlice.selectors
export default themeSlice
