import Navbar from './components/Navbar'
import HeroSpline from './components/HeroSpline'
import TheProblem from './components/TheProblem'
import HowWeThink from './components/HowWeThink'
import SystemsWeBuild from './components/SystemsWeBuild'
import BeforeAfter from './components/BeforeAfter'
import Portfolio from './components/Portfolio'
import KreargLabs from './components/KreargLabs'
import AnimatedStats from './components/AnimatedStats'
import StackValues from './components/StackValues'
import Contact from './components/Contact'
import { CTA, Footer } from './components/CtaFooter'

export default function App() {
  return (
    <>
      <Navbar />
      <HeroSpline />
      <TheProblem />
      <HowWeThink />
      <SystemsWeBuild />
      <BeforeAfter />
      <Portfolio />
      <KreargLabs />
      <AnimatedStats />
      <StackValues />
      <Contact />
      <CTA />
      <Footer />
    </>
  )
}
