import './index.css'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import Services from './components/Services'
import Process from './components/Process'
import { CTA, Footer } from './components/CtaFooter'

export default function App() {
  return (
    <>
      <Navbar />
      <Hero />
      <Services />
      <Process />
      <CTA />
      <Footer />
    </>
  )
}
