import React from 'react'
import Hero from './components/Hero'
import About from './components/About'
import Program from './components/Program'
import Speakers from './components/Speakers'
import Testimonials from './components/Testimonials'
import Contact from './components/Contact'
import Footer from './components/Footer'
import NavbarMenu from './components/Navbar'

const App = () => {
  return (
   <> 
   <NavbarMenu />
   <Hero />
   <About />
   <Program />
   <Speakers />
   <Testimonials />
   <Contact />
   <Footer />
   
   
   </>
  )
}

export default App