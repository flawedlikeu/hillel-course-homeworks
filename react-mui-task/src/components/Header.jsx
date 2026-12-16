import { useState } from 'react'
import AppBar from '@mui/material/AppBar'
import Box from '@mui/material/Box'
import Button from '@mui/material/Button'
import Container from '@mui/material/Container'
import Drawer from '@mui/material/Drawer'
import IconButton from '@mui/material/IconButton'
import List from '@mui/material/List'
import ListItemButton from '@mui/material/ListItemButton'
import ListItemText from '@mui/material/ListItemText'
import Toolbar from '@mui/material/Toolbar'
import Typography from '@mui/material/Typography'
import MenuIcon from '@mui/icons-material/Menu'
import ThemeToggle from './ThemeToggle.jsx'

function Header({ title, links }) {
  const [isMenuOpen, setIsMenuOpen] = useState(false)

  return (
    <AppBar position="sticky">
      <Container maxWidth="lg">
        <Toolbar disableGutters sx={{ gap: 1 }}>
          <Typography
            component="a"
            href="#top"
            variant="h3"
            sx={{ flexGrow: 1, color: 'inherit', textDecoration: 'none' }}
          >
            {title}
          </Typography>

          <Box component="nav" aria-label="Main" sx={{ display: { xs: 'none', sm: 'flex' }, gap: 1 }}>
            {links.map(({ href, label }) => (
              <Button key={href} href={href} color="inherit">
                {label}
              </Button>
            ))}
          </Box>

          <ThemeToggle />

          <IconButton
            aria-label="Open menu"
            onClick={() => setIsMenuOpen(true)}
            sx={{ display: { xs: 'inline-flex', sm: 'none' } }}
          >
            <MenuIcon />
          </IconButton>
        </Toolbar>
      </Container>

      <Drawer anchor="right" open={isMenuOpen} onClose={() => setIsMenuOpen(false)}>
        <Box component="nav" aria-label="Main" sx={{ width: 240, pt: 2 }}>
          <List>
            {links.map(({ href, label }) => (
              <ListItemButton
                key={href}
                component="a"
                href={href}
                onClick={() => setIsMenuOpen(false)}
              >
                <ListItemText primary={label} />
              </ListItemButton>
            ))}
          </List>
        </Box>
      </Drawer>
    </AppBar>
  )
}

export default Header
