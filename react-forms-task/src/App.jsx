import ControlledForm from './components/ControlledForm.jsx'
import UncontrolledForm from './components/UncontrolledForm.jsx'
import UserList from './components/UserList.jsx'

function App() {
  return (
    <main className="app">
      <h1>Forms &amp; Data Fetching</h1>
      <ControlledForm />
      <UncontrolledForm />
      <UserList />
    </main>
  )
}

export default App
