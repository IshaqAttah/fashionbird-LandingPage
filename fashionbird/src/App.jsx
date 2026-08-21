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
