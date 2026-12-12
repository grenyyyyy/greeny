
import { useEffect, useState } from 'react'
import {
  BrowserRouter,
  Routes,
  Route,
  useLocation,
} from 'react-router-dom'

import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

import Preloader from './components/Preloader'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import About from './components/About'
import Services from './components/Services'
import Projects from './components/Projects'
import Footer from './components/Footer'
import ScrollTopButton from './components/ScrollTopButton'

import AboutPage from './components/AboputPage'
import ServicesPage from './components/ServicesPage'
import ProjectPage from './components/ProjectPage'
import ContactPage from './components/Contactpage'

gsap.registerPlugin(ScrollTrigger)

function AppContent() {
  const [loaded, setLoaded] = useState(() => {
    return sessionStorage.getItem('garden-preloader-shown') === 'true'
  })

  const location = useLocation()

  // Scroll to top on every route change
  useEffect(() => {
    window.scrollTo({
      top: 0,
      behavior: 'instant',
    })
  }, [location.pathname])

  // GSAP animations
  useEffect(() => {
    if (!loaded) return

    const ctx = gsap.context(() => {
      gsap.from('.hero-content', {
        opacity: 0,
        y: 45,
        duration: 1.2,
        stagger: 0.2,
        delay: 0.35,
        ease: 'power3.out',
      })

      gsap.utils.toArray('.section-label').forEach((element) => {
        gsap.from(element, {
          opacity: 0,
          y: 20,
          duration: 0.8,
          scrollTrigger: {
            trigger: element,
            start: 'top 90%',
            once: true,
          },
        })
      })

      gsap.set('.service-card', {
        opacity: 0,
        y: 50,
      })

      ScrollTrigger.batch('.service-card', {
        start: 'top 88%',
        once: true,
        onEnter: (cards) => {
          gsap.to(cards, {
            opacity: 1,
            y: 0,
            duration: 0.8,
            stagger: 0.15,
            ease: 'power2.out',
            overwrite: true,
          })
        },
      })
    })

    ScrollTrigger.refresh()

    const timer = setTimeout(() => {
      ScrollTrigger.refresh()
    }, 1000)

    return () => {
      clearTimeout(timer)
      ctx.revert()
    }
  }, [loaded, location.pathname])

  return (
    <>
      {!loaded && (
        <Preloader onDone={() => setLoaded(true)} />
      )}

      <Navbar />

      <main>
        <Routes>
          {/* HOME PAGE */}
          <Route
            path="/"
            element={
              <>
                <Hero />
                <About />
                <Services />
                <Projects />
              </>
            }
          />

          {/* ABOUT PAGE */}
          <Route path="/about" element={<AboutPage />} />

          {/* SERVICES PAGE */}
          <Route path="/services" element={<ServicesPage />} />

          {/* PROJECTS PAGE */}
          <Route path="/projects" element={<ProjectPage />} />

          {/* CONTACT PAGE */}
          <Route path="/contact" element={<ContactPage />} />

          {/* 404 PAGE */}
          <Route
            path="*"
            element={
              <div className="min-h-screen flex flex-col items-center justify-center">
                <h1 className="text-8xl font-bold">404</h1>
                <p className="mt-4">Page Not Found</p>
              </div>
            }
          />
        </Routes>
      </main>

      <Footer />
      <ScrollTopButton />
    </>
  )
}

export default function App() {
  return (
    <BrowserRouter>
      <AppContent />
    </BrowserRouter>
  )
}
