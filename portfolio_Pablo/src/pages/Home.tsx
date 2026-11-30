import Hero from '../components/home/Hero'
import Specialties from '../components/home/Specialties'
import FeaturedProjects from '../components/home/FeaturedProjects'
import './Home.css'

function Home() {
  return (
    <div className="home">
      <Hero />
      <Specialties />
      <FeaturedProjects />
    </div>
  )
}

export default Home
