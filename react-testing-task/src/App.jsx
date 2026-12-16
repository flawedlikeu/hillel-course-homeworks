import UserProfile from './components/UserProfile.jsx'

function App() {
  return (
    <main className="app">
      <h1 className="app__title">User Profile</h1>
      <p className="app__lead">Loaded from jsonplaceholder.typicode.com/users/1</p>
      <UserProfile userId={1} />
    </main>
  )
}

export default App
