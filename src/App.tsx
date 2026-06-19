import { HelmetProvider } from 'react-helmet-async'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import Services from './components/Services'
import Realisations from './components/Realisations'
import Zones from './components/Zones'
import Temoignages from './components/Temoignages'
import DevisForm from './components/DevisForm'
import WhatsAppButton from './components/WhatsAppButton'
import Footer from './components/Footer'
import SEO from './components/SEO'

function App() {
  return (
    <HelmetProvider>
      <SEO />
      <Navbar />
      <main>
        <Hero />
        <Services />
        <Realisations />
        <Zones />
        <Temoignages />
        <DevisForm />
      </main>
      <Footer />
      <WhatsAppButton />
    </HelmetProvider>
  )
}

export default App
