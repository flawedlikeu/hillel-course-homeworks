import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import DataRouterApp from './DataRouterApp.jsx'

const Root = import.meta.env.VITE_ROUTER === 'data' ? DataRouterApp : App

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <Root />
  </StrictMode>,
)
