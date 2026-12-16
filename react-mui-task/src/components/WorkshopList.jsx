import { useState } from 'react'
import Container from '@mui/material/Container'
import Grid from '@mui/material/Grid'
import Stack from '@mui/material/Stack'
import Typography from '@mui/material/Typography'
import LevelFilter from './LevelFilter.jsx'
import WorkshopCard from './WorkshopCard.jsx'

function WorkshopList({ workshops, levels, onSelect }) {
  const [level, setLevel] = useState('All')
  const visible = level === 'All' ? workshops : workshops.filter((item) => item.level === level)

  return (
    <Container maxWidth="lg" component="section" id="workshops" sx={{ py: 6, scrollMarginTop: 64 }}>
      <Stack
        direction={{ xs: 'column', md: 'row' }}
        spacing={2}
        sx={{ justifyContent: 'space-between', alignItems: { md: 'flex-end' }, mb: 3 }}
      >
        <div>
          <Typography variant="h2">Workshops</Typography>
          <Typography color="text.secondary">
            {visible.length} of {workshops.length} shown
          </Typography>
        </div>
        <LevelFilter levels={levels} value={level} onChange={setLevel} />
      </Stack>

      <Grid container spacing={3}>
        {visible.map((workshop) => (
          <Grid key={workshop.id} size={{ xs: 12, sm: 6, md: 4 }}>
            <WorkshopCard workshop={workshop} onSelect={onSelect} />
          </Grid>
        ))}
      </Grid>
    </Container>
  )
}

export default WorkshopList
