/* filepath: src/App.tsx */
import './App.css'
import Navigation from './components/Navigation/Navigation'
import Home from './components/Home/Home'
import About from './components/About/About'
import WorkExperience from './components/WorkExperience/WorkExperience'
import Projects from './components/Projects/Projects'
import {
  BsLinkedin,
  BsInstagram,
  BsFillFileEarmarkPersonFill,
} from 'react-icons/bs'

function App() {
  return (
    <div className="App">
      <header className="header">
        <div className="header-container">
          <Navigation />
        </div>
      </header>

      <main className="content">
        <Home />
        <About />
        <WorkExperience />
        <Projects />
      </main>

      <footer className="site-footer" id="contact">
        <div className="site-footer-inner">
          <div className="site-footer-intro">
            <span className="site-footer-eyebrow">Get in touch</span>
            <p className="site-footer-heading">Gonçalo Galego</p>
            <p className="site-footer-sub">Software Developer — Porto, Portugal</p>
          </div>

          <div className="site-footer-links">
            <a
              href="https://www.linkedin.com/in/gogalego22"
              target="_blank"
              rel="noreferrer"
              className="site-footer-link"
              aria-label="LinkedIn profile"
            >
              <BsLinkedin aria-hidden="true" />
              <span>LinkedIn</span>
            </a>
            <a
              href="https://www.instagram.com/gogalego"
              target="_blank"
              rel="noreferrer"
              className="site-footer-link"
              aria-label="Instagram profile"
            >
              <BsInstagram aria-hidden="true" />
              <span>Instagram</span>
            </a>
            <a
              href="https://drive.google.com/uc?export=download&id=1LM4D0w59q7JmocUE74zaCmp0tBz4gqbG"
              target="_blank"
              rel="noreferrer"
              className="site-footer-link"
              aria-label="Download resume"
            >
              <BsFillFileEarmarkPersonFill aria-hidden="true" />
              <span>Resume</span>
            </a>
          </div>
        </div>
      </footer>
    </div>
  )
}

export default App