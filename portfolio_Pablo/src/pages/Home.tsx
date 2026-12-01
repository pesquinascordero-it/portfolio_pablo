import Hero from '../components/home/Hero'
import Specialties from '../components/home/Specialties'
import TechStack from '../components/home/TechStack'
import CTA from '../components/home/CTA'
import './Home.css'

function Home() {
  return (
    <div className="home">
      <Hero />
      <div id="experiencia" className="home-pantalla">
        <TechStack />
        <Specialties />
        <CTA />
      </div>
    </div>
  )
}

export default Home
