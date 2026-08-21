import { useState } from 'react'
import './App.css'
import NavBar from './components/NavBar'
import CustomerPage from './components/customerLandingPage/CustomerPage'

function App() {

  const [user, setUser] = useState('customer')

  return (
    <>
      <div>
        <NavBar onUser={setUser} currentUser={user}/>
        <CustomerPage/>
      </div>
    </>
  )
}

export default App
