import { Link, useLocation } from 'react-router'

function Home() {
  const { state } = useLocation()
  const sender = state?.sender

  return (
    <section className="page">
      <h1>Це домашня сторінка</h1>
      {sender && (
        <p className="flash" role="status">
          Дякуємо, {sender}! Ваше повідомлення надіслано.
        </p>
      )}
      <p>
        Навігація працює без перезавантаження браузера: react-router змінює адресу та показує потрібний
        компонент на клієнті.
      </p>
      <p>
        Почніть зі сторінки <Link to="/about">про нас</Link> або перейдіть одразу до{' '}
        <Link to="/contact">контактів</Link>.
      </p>
    </section>
  )
}

export default Home
