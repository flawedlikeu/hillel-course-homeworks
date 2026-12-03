import { BrowserRouter, Route, Routes } from 'react-router'
import Layout from './components/Layout.jsx'
import NotFound from './components/NotFound.jsx'
import { routes } from './routes.js'

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route element={<Layout />}>
          {routes.map(({ path, Component }) => (
            <Route key={path} path={path} element={<Component />} />
          ))}
          <Route path="*" element={<NotFound />} />
        </Route>
      </Routes>
    </BrowserRouter>
  )
}

export default App
