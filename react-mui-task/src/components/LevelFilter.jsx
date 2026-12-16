import ToggleButton from '@mui/material/ToggleButton'
import ToggleButtonGroup from '@mui/material/ToggleButtonGroup'

function LevelFilter({ levels, value, onChange }) {
  const handleChange = (_event, nextValue) => {
    if (nextValue !== null) onChange(nextValue)
  }

  return (
    <ToggleButtonGroup
      value={value}
      exclusive
      onChange={handleChange}
      aria-label="Filter by level"
      size="small"
      sx={{ flexWrap: 'wrap' }}
    >
      <ToggleButton value="All">All</ToggleButton>
      {levels.map((level) => (
        <ToggleButton key={level} value={level}>
          {level}
        </ToggleButton>
      ))}
    </ToggleButtonGroup>
  )
}

export default LevelFilter
