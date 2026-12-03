import { createBrowserRouter, RouterProvider } from 'react-router'
import Layout from './components/Layout.jsx'
import NotFound from './components/NotFound.jsx'
import { routes } from './routes.js'

const router = createBrowserRouter([
  {
    Component: Layout,
    children: [
      ...routes.map(({ path, Component }) => ({ path, Component })),
      { path: '*', Component: NotFound },
    ],
  },
])

function DataRouterApp() {
  return <RouterProvider router={router} />
}

export default DataRouterApp
