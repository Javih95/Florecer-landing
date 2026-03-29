import './App.css'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import WhatsAppButton from './components/WhatsAppButton'
import About from './components/About'
import Services from './components/Services'
import Equipment from './components/Equipment'
import CTA from './components/CTA'
import Gallery from './components/Gallery'
import Contact from './components/Contact'
import Clients from './components/Clients'
import Footer from './components/Footer'
function App() {
  return (    
        <div>
          <Navbar />
          <Hero />
          <WhatsAppButton />
          <About />
          <Services />
          <Equipment />
          <CTA />
          <Gallery />
          <Contact />
          <Clients />
          <Footer />
        </div>)
}

export default App
