import { memo } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { selectTheme, toggleTheme } from '../redux/slices/themeSlice.js'

function ThemeToggle() {
  const theme = useSelector(selectTheme)
  const dispatch = useDispatch()

  return (
    <button className="link-button" type="button" onClick={() => dispatch(toggleTheme())}>
      {theme === 'light' ? 'Dark mode' : 'Light mode'}
    </button>
  )
}

export default memo(ThemeToggle)
