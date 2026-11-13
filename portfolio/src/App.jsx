import About from "./components/About"
import Contact from "./components/Contact"
import Experience from "./components/Experience"
import Home from "./components/Home"
import Nav from "./components/Nav"
import Projects from "./components/Projects"
import {Reveal} from "./components/Reveal"

function App() {
 
  return (
    <>
      <Nav/>
      <Home/>
      <Reveal>
      <About/>
      </Reveal>
      <Reveal delay={0.1}>
      <Projects/>
      </Reveal>
      <Reveal>
      <Experience/>
      </Reveal>
      <Reveal>
      <Contact/>
      </Reveal>
    </>
  )
}

export default App
