import About from '../sections/About.jsx'
import Contact from '../sections/Contact.jsx'
import Hero from '../sections/Hero.jsx'
import Poll from '../sections/Poll.jsx'
import Roadmap from '../sections/Roadmap.jsx'
import SocialWork from '../sections/SocialWork.jsx'
import Updates from '../sections/Updates.jsx'
import Vision from '../sections/Vision.jsx'

export default function Home() {
  return (
    <>
      <Hero />
      <About />
      <Vision />
      <Roadmap />
      <Poll />
      <SocialWork />
      <Updates />
      <Contact />
    </>
  )
}
