import { useState } from 'react'
import './App.css'
import NavBar from './components/NavBar'
import AboutPage from './components/AboutPage'
import AccessPage from './components/AccessPage'
import SectionPage from './components/SectionPage'
import CardsPage from './components/CardsPage'
import Footer from './components/Footer'

function App() {
  const [count, setCount] = useState(0)

  return (
    <div>
       <NavBar/> 
       <SectionPage/>
       <AboutPage/>  
       <CardsPage/> 
      <AccessPage/>
      <Footer/>
    </div>
    
    
  )
}

export default App
