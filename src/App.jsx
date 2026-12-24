import Spotlight from './components/layout/Spotlight.jsx'
import Sidebar from './components/layout/Sidebar.jsx'
import Intro from './components/sections/Intro.jsx'
import Projects from './components/sections/Projects.jsx'
import Experience from './components/sections/Experience.jsx'
import Skills from './components/sections/Skills.jsx'
import About from './components/sections/About.jsx'
import Contact from './components/sections/Contact.jsx'

export default function App() {
  return (
    <>
      <a
        href="#content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-50 focus:rounded-xl focus:bg-accent focus:px-4 focus:py-3 focus:text-sm focus:font-bold focus:text-accent-ink"
      >
        Skip to content
      </a>
      <Spotlight />
      <Sidebar />
      <main id="content" className="lg:pl-64">
        <div className="mx-auto max-w-6xl px-5 pt-20 pb-28 sm:px-10 lg:px-16 lg:pt-12">
          <Intro />
          <About first />
          <Projects />
          <Experience />
          <Skills />
          <Contact />
        </div>
      </main>
    </>
  )
}
