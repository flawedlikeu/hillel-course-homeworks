import Button from '@mui/material/Button'
import Card from '@mui/material/Card'
import CardActions from '@mui/material/CardActions'
import CardContent from '@mui/material/CardContent'
import Chip from '@mui/material/Chip'
import Stack from '@mui/material/Stack'
import Typography from '@mui/material/Typography'
import AccessTimeOutlined from '@mui/icons-material/AccessTimeOutlined'
import EventSeatOutlined from '@mui/icons-material/EventSeatOutlined'

const LEVEL_COLORS = {
  Beginner: 'success',
  Intermediate: 'primary',
  Advanced: 'secondary',
}

const formatPrice = (price) => `${price.toLocaleString('uk-UA')} ₴`

function WorkshopCard({ workshop, onSelect }) {
  const { title, level, description, hours, seatsLeft, price } = workshop
  const isFull = seatsLeft === 0

  return (
    <Card component="article" sx={{ height: '100%', display: 'flex', flexDirection: 'column' }}>
      <CardContent sx={{ flexGrow: 1 }}>
        <Chip label={level} color={LEVEL_COLORS[level]} size="small" variant="outlined" />
        <Typography variant="h3" component="h3" sx={{ mt: 1.5, mb: 1 }}>
          {title}
        </Typography>
        <Typography variant="body2" color="text.secondary" sx={{ mb: 2 }}>
          {description}
        </Typography>
        <Stack direction="row" spacing={2} sx={{ color: 'text.secondary' }}>
          <Stack direction="row" spacing={0.5} sx={{ alignItems: 'center' }}>
            <AccessTimeOutlined fontSize="small" aria-hidden="true" />
            <Typography variant="body2">{hours} hours</Typography>
          </Stack>
          <Stack direction="row" spacing={0.5} sx={{ alignItems: 'center' }}>
            <EventSeatOutlined fontSize="small" aria-hidden="true" />
            <Typography variant="body2">{isFull ? 'No seats' : `${seatsLeft} seats left`}</Typography>
          </Stack>
        </Stack>
      </CardContent>
      <CardActions sx={{ px: 2, pb: 2, justifyContent: 'space-between' }}>
        <Typography sx={{ fontWeight: 600 }}>{formatPrice(price)}</Typography>
        <Button variant="contained" disabled={isFull} onClick={() => onSelect(workshop.id)}>
          {isFull ? 'Fully booked' : 'Sign up'}
        </Button>
      </CardActions>
    </Card>
  )
}

export default WorkshopCard
