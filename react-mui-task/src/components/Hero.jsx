import Button from '@mui/material/Button'
import Container from '@mui/material/Container'
import Stack from '@mui/material/Stack'
import Typography from '@mui/material/Typography'

function Hero({ title, text, primaryAction, secondaryAction }) {
  return (
    <Container maxWidth="lg" component="section" sx={{ py: { xs: 6, md: 10 } }}>
      <Typography variant="overline" color="primary">
        Weekend workshops
      </Typography>
      <Typography variant="h1" sx={{ maxWidth: 720, my: 2 }}>
        {title}
      </Typography>
      <Typography color="text.secondary" sx={{ maxWidth: 560, mb: 4, fontSize: '1.0625rem' }}>
        {text}
      </Typography>
      <Stack direction={{ xs: 'column', sm: 'row' }} spacing={2}>
        <Button variant="contained" size="large" href={primaryAction.href}>
          {primaryAction.label}
        </Button>
        <Button variant="outlined" size="large" href={secondaryAction.href}>
          {secondaryAction.label}
        </Button>
      </Stack>
    </Container>
  )
}

export default Hero
