import './App.css'
import { gsap } from 'gsap'
import{ ScrollTrigger, SplitText} from 'gsap/all'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import Life from './components/Life'

function App() {

  gsap.registerPlugin(ScrollTrigger, SplitText);

  return (
    <>
      <Navbar/>
      <Hero />
      <Life />
    </>
  )
}

export default App
