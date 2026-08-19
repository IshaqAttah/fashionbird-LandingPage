import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import NavBar from './components/landingPage/NavBar'
import Hero from './components/landingPage/Hero'
import Features from './components/landingPage/Features'
import AppDemo from './components/landingPage/AppDemo'
import OurStory from './components/landingPage/OurStory'
import SimpleSteps from './components/landingPage/SimpleSteps'
import Download from './components/landingPage/Download'
import Footer from './components/landingPage/Footer'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
      <div>
        <NavBar/>
        <Hero/>
        <Features/>
        <AppDemo/>
        <OurStory/>
        <SimpleSteps/>
        <Download/>
        <Footer/>
      </div>
    </>
  )
}

export default App
