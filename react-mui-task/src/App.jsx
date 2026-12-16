import { useState } from 'react'
import Box from '@mui/material/Box'
import { LEVELS, workshops } from './data/workshops.js'
import Footer from './components/Footer.jsx'
import Header from './components/Header.jsx'
import Hero from './components/Hero.jsx'
import SignUpForm from './components/SignUpForm.jsx'
import WorkshopList from './components/WorkshopList.jsx'

const NAV_LINKS = [
  { href: '#workshops', label: 'Workshops' },
  { href: '#signup', label: 'Sign up' },
]

function App() {
  const [workshopId, setWorkshopId] = useState('')

  const selectWorkshop = (id) => {
    setWorkshopId(id)
    document.getElementById('signup').scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <Box id="top">
      <Header title="Weekend Workshops" links={NAV_LINKS} />
      <main>
        <Hero
          title="Learn frontend in one weekend at a time"
          text="Short hands-on workshops for every level: from your first HTML page to Redux Toolkit. Small groups, online or in person."
          primaryAction={{ href: '#workshops', label: 'See workshops' }}
          secondaryAction={{ href: '#signup', label: 'Sign up' }}
        />
        <WorkshopList workshops={workshops} levels={LEVELS} onSelect={selectWorkshop} />
        <SignUpForm workshops={workshops} workshopId={workshopId} onWorkshopChange={setWorkshopId} />
      </main>
      <Footer text="Weekend Workshops — a study project built with React and Material UI." />
    </Box>
  )
}

export default App
