import { useState } from 'react'
import Alert from '@mui/material/Alert'
import Button from '@mui/material/Button'
import Checkbox from '@mui/material/Checkbox'
import Container from '@mui/material/Container'
import FormControl from '@mui/material/FormControl'
import FormControlLabel from '@mui/material/FormControlLabel'
import FormHelperText from '@mui/material/FormHelperText'
import FormLabel from '@mui/material/FormLabel'
import Grid from '@mui/material/Grid'
import List from '@mui/material/List'
import ListItem from '@mui/material/ListItem'
import ListItemText from '@mui/material/ListItemText'
import MenuItem from '@mui/material/MenuItem'
import Paper from '@mui/material/Paper'
import Radio from '@mui/material/Radio'
import RadioGroup from '@mui/material/RadioGroup'
import Snackbar from '@mui/material/Snackbar'
import TextField from '@mui/material/TextField'
import Typography from '@mui/material/Typography'

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/

const FORMATS = [
  { value: 'online', label: 'Online' },
  { value: 'offline', label: 'In person' },
]

const INITIAL_VALUES = { name: '', email: '', format: 'online', comment: '', agree: false }

const validate = ({ name, email, agree }, workshopId) => {
  const errors = {}
  if (name.trim().length < 2) errors.name = 'Enter your name, at least 2 characters'
  if (!EMAIL_PATTERN.test(email.trim())) errors.email = 'Enter a valid email, for example name@example.com'
  if (!workshopId) errors.workshop = 'Choose a workshop'
  if (!agree) errors.agree = 'Please confirm to continue'
  return errors
}

function SignUpForm({ workshops, workshopId, onWorkshopChange }) {
  const [values, setValues] = useState(INITIAL_VALUES)
  const [errors, setErrors] = useState({})
  const [registrations, setRegistrations] = useState([])
  const [notice, setNotice] = useState(null)

  const available = workshops.filter(({ seatsLeft }) => seatsLeft > 0)

  const handleChange = (event) => {
    const { name, value, type, checked } = event.target
    setValues((prev) => ({ ...prev, [name]: type === 'checkbox' ? checked : value }))
    setErrors((prev) => ({ ...prev, [name]: undefined }))
  }

  const handleWorkshopChange = (event) => {
    onWorkshopChange(event.target.value)
    setErrors((prev) => ({ ...prev, workshop: undefined }))
  }

  const handleSubmit = (event) => {
    event.preventDefault()
    const nextErrors = validate(values, workshopId)
    setErrors(nextErrors)
    if (Object.keys(nextErrors).length > 0) return

    const workshop = workshops.find(({ id }) => id === workshopId)
    const registration = {
      id: crypto.randomUUID(),
      name: values.name.trim(),
      workshop: workshop.title,
      format: FORMATS.find(({ value }) => value === values.format).label,
    }
    setRegistrations((prev) => [registration, ...prev])
    setNotice(`${registration.name}, you are signed up for "${workshop.title}".`)
    setValues(INITIAL_VALUES)
    onWorkshopChange('')
  }

  return (
    <Container maxWidth="lg" component="section" id="signup" sx={{ py: 6, scrollMarginTop: 64 }}>
      <Grid container spacing={4}>
        <Grid size={{ xs: 12, md: 5 }}>
          <Typography variant="h2" gutterBottom>
            Sign up
          </Typography>
          <Typography color="text.secondary">
            Pick a workshop and leave your contacts. We will send the address or the meeting link a
            day before the start.
          </Typography>

          {registrations.length > 0 && (
            <Paper sx={{ mt: 3 }}>
              <Typography variant="overline" component="h3" sx={{ px: 2, pt: 1.5, display: 'block' }}>
                Your sign-ups ({registrations.length})
              </Typography>
              <List dense>
                {registrations.map(({ id, name, workshop, format }) => (
                  <ListItem key={id}>
                    <ListItemText primary={workshop} secondary={`${name} · ${format}`} />
                  </ListItem>
                ))}
              </List>
            </Paper>
          )}
        </Grid>

        <Grid size={{ xs: 12, md: 7 }}>
          <Paper component="form" noValidate onSubmit={handleSubmit} sx={{ p: { xs: 2, sm: 3 } }}>
            <Grid container spacing={2}>
              <Grid size={{ xs: 12, sm: 6 }}>
                <TextField
                  id="signup-name"
                  name="name"
                  label="Name"
                  value={values.name}
                  onChange={handleChange}
                  error={Boolean(errors.name)}
                  helperText={errors.name}
                  autoComplete="name"
                  required
                  fullWidth
                />
              </Grid>
              <Grid size={{ xs: 12, sm: 6 }}>
                <TextField
                  id="signup-email"
                  name="email"
                  type="email"
                  label="Email"
                  value={values.email}
                  onChange={handleChange}
                  error={Boolean(errors.email)}
                  helperText={errors.email}
                  autoComplete="email"
                  required
                  fullWidth
                />
              </Grid>
              <Grid size={12}>
                <TextField
                  id="signup-workshop"
                  select
                  label="Workshop"
                  value={workshopId}
                  onChange={handleWorkshopChange}
                  error={Boolean(errors.workshop)}
                  helperText={errors.workshop ?? 'Fully booked workshops are not listed'}
                  required
                  fullWidth
                >
                  {available.map(({ id, title, level }) => (
                    <MenuItem key={id} value={id}>
                      {title} · {level}
                    </MenuItem>
                  ))}
                </TextField>
              </Grid>
              <Grid size={12}>
                <FormControl>
                  <FormLabel id="signup-format-label">Format</FormLabel>
                  <RadioGroup
                    row
                    aria-labelledby="signup-format-label"
                    name="format"
                    value={values.format}
                    onChange={handleChange}
                  >
                    {FORMATS.map(({ value, label }) => (
                      <FormControlLabel key={value} value={value} control={<Radio />} label={label} />
                    ))}
                  </RadioGroup>
                </FormControl>
              </Grid>
              <Grid size={12}>
                <TextField
                  id="signup-comment"
                  name="comment"
                  label="Comment"
                  value={values.comment}
                  onChange={handleChange}
                  multiline
                  minRows={3}
                  fullWidth
                />
              </Grid>
              <Grid size={12}>
                <FormControl error={Boolean(errors.agree)}>
                  <FormControlLabel
                    control={
                      <Checkbox
                        name="agree"
                        checked={values.agree}
                        onChange={handleChange}
                        slotProps={{
                          input: {
                            'aria-invalid': Boolean(errors.agree),
                            'aria-describedby': errors.agree ? 'signup-agree-error' : undefined,
                          },
                        }}
                      />
                    }
                    label="I agree to be contacted about this workshop"
                  />
                  {errors.agree && <FormHelperText id="signup-agree-error">{errors.agree}</FormHelperText>}
                </FormControl>
              </Grid>
              <Grid size={12}>
                <Button type="submit" variant="contained" size="large">
                  Sign up
                </Button>
              </Grid>
            </Grid>
          </Paper>
        </Grid>
      </Grid>

      <Snackbar
        open={Boolean(notice)}
        autoHideDuration={5000}
        onClose={() => setNotice(null)}
        anchorOrigin={{ vertical: 'bottom', horizontal: 'center' }}
      >
        <Alert severity="success" variant="filled" onClose={() => setNotice(null)}>
          {notice}
        </Alert>
      </Snackbar>
    </Container>
  )
}

export default SignUpForm
