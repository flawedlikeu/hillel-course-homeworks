import { NavLink, Outlet } from 'react-router'
import { routes } from '../routes.js'

const getLinkClassName = ({ isActive }) => (isActive ? 'nav__link nav__link--active' : 'nav__link')

function Layout() {
  return (
    <div className="layout">
      <header className="header">
        <span className="logo">Router Demo</span>
        <nav className="nav">
          {routes.map(({ path, label }) => (
            <NavLink key={path} to={path} end={path === '/'} className={getLinkClassName}>
              {label}
            </NavLink>
          ))}
        </nav>
      </header>
      <main className="content">
        <Outlet />
      </main>
    </div>
  )
}

export default Layout
