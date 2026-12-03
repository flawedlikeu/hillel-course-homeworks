import Home from './components/Home.jsx'
import About from './components/About.jsx'
import Contact from './components/Contact.jsx'

export const routes = [
  { path: '/', label: 'Головна', Component: Home },
  { path: '/about', label: 'Про нас', Component: About },
  { path: '/contact', label: 'Контакти', Component: Contact },
]
