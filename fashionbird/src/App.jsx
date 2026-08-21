import { useState } from 'react'
import './App.css'
import NavBar from './components/NavBar'
import CustomerPage from './components/customerLandingPage/CustomerPage'
import VendorPage from './components/vendorLandingPage/VendorPage'

function App() {

  const [user, setUser] = useState('vendor')

  return (
    <>
      <div>
        <NavBar onUser={setUser} currentUser={user}/>
        {user === 'customer' ? <CustomerPage/> : ''}
        {user === 'vendor' ? <VendorPage/> : ''}
      </div>
    </>
  )
}

export default App
