import Container from '@mui/material/Container'
import Divider from '@mui/material/Divider'
import Typography from '@mui/material/Typography'

function Footer({ text }) {
  return (
    <Container maxWidth="lg" component="footer" sx={{ pb: 4 }}>
      <Divider sx={{ mb: 3 }} />
      <Typography variant="body2" color="text.secondary">
        {text}
      </Typography>
    </Container>
  )
}

export default Footer
