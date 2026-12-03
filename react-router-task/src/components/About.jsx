const FEATURES = [
  'BrowserRouter + Routes/Route у App.jsx',
  'NavLink з підсвічуванням активного посилання',
  'Вкладені маршрути з Outlet у спільному Layout',
  'Маршрути й меню генеруються з одного масиву',
  'useNavigate для переходу після відправки форми',
]

function About() {
  return (
    <section className="page">
      <h1>Це сторінка про нас</h1>
      <p>Навчальний проект для курсу Hillel, що демонструє маршрутизацію з react-router.</p>
      <ul className="features">
        {FEATURES.map((feature) => (
          <li key={feature}>{feature}</li>
        ))}
      </ul>
    </section>
  )
}

export default About
