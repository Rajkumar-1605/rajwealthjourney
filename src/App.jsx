import About from './components/About'
import Collaborations from './components/Collaborations'
import Consultation from './components/Consultation'
import Contact from './components/Contact'
import Footer from './components/Footer'
import Hero from './components/Hero'
import Navbar from './components/Navbar'
import Services from './components/Services'
import SocialLinks from './components/SocialLinks'
import SpotlightEffect from './components/SpotlightEffect'

export default function App() {
  return (
    <>
      <SpotlightEffect />
      <Navbar />
      <main>
        <Hero />
        <About />
        <Services />
        <SocialLinks />
        <Consultation />
        <Collaborations />
        <Contact />
      </main>
      <Footer />
    </>
  )
}
