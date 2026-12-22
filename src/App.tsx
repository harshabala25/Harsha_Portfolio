import Navbar from './components/Navbar'
import Hero from './components/Hero'
import Experience from './components/Experience'
import Projects from './components/Projects'
import Skills from './components/Skills'
import Education from './components/Education'

export default function App() {
  return (
    <>
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-20 focus:bg-paper focus:p-2"
      >
        Skip to content
      </a>
      <Navbar />
      <main id="main" className="mx-auto max-w-4xl px-6 pb-20">
        <Hero />
        <Experience />
        <Projects />
        <Skills />
        <Education />
      </main>
    </>
  )
}
