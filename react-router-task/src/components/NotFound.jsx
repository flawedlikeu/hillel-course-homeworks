import { Link } from 'react-router'

function NotFound() {
  return (
    <section className="page">
      <h1>404 — сторінку не знайдено</h1>
      <p>
        Такої адреси немає. <Link to="/">Повернутися на головну</Link>
      </p>
    </section>
  )
}

export default NotFound
