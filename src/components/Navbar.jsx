
import { useState, useEffect, useRef } from 'react'
import { Link, NavLink, useLocation } from 'react-router-dom'
import gsap from 'gsap'
import { Leaf, ArrowUpRight } from 'lucide-react'

const links = [
  ['Home', '/'],
  ['About', '/about'],
  ['Services', '/services'],
  ['Projects', '/projects'],
  ['Contact', '/contact'],
]

export default function Navbar() {
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)

  const menuRef = useRef(null)
  const tl = useRef(null)
  const mounted = useRef(false)

  const location = useLocation()

  // Header style on scroll
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40)

    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })

    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  // Close menu on route change
  useEffect(() => {
    setOpen(false)
  }, [location.pathname])

  // Full screen menu animation
  useEffect(() => {
    const reduced = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches

    const ctx = gsap.context(() => {
      const origin = 'at calc(100% - 44px) 48px'
      const radius =
        Math.ceil(Math.hypot(window.innerWidth, window.innerHeight)) + 80

      gsap.set(menuRef.current, {
        autoAlpha: 0,
        clipPath: `circle(0px ${origin})`,
      })

      tl.current = gsap
        .timeline({
          paused: true,
          onReverseComplete: () =>
            gsap.set(menuRef.current, { autoAlpha: 0 }),
        })
        .to(menuRef.current, {
          clipPath: `circle(${radius}px ${origin})`,
          duration: 1,
          ease: 'expo.inOut',
        })
        .from(
          '.m-link',
          {
            yPercent: 110,
            duration: 0.9,
            stagger: 0.08,
            ease: 'power4.out',
          },
          0.35
        )
        .from(
          '.m-fade',
          {
            autoAlpha: 0,
            y: 24,
            duration: 0.7,
            stagger: 0.1,
            ease: 'power3.out',
          },
          0.7
        )

      if (reduced) tl.current.timeScale(12)
    }, menuRef)

    return () => ctx.revert()
  }, [])

  // Open / close animation
  useEffect(() => {
    if (!mounted.current) {
      mounted.current = true
      return
    }

    if (!tl.current) return

    if (open) {
      gsap.set(menuRef.current, { autoAlpha: 1 })
      tl.current.play()
    } else {
      tl.current.reverse()
    }
  }, [open])

  // Lock scrolling when menu opens
  useEffect(() => {
    if (!open) return

    const previous = document.body.style.overflow
    document.body.style.overflow = 'hidden'

    return () => {
      document.body.style.overflow = previous
    }
  }, [open])

  // Escape key and resize
  useEffect(() => {
    if (!open) return

    const onKey = (e) => {
      if (e.key === 'Escape') setOpen(false)
    }

    const onResize = () => {
      if (window.innerWidth >= 768) setOpen(false)
    }

    window.addEventListener('keydown', onKey)
    window.addEventListener('resize', onResize)

    return () => {
      window.removeEventListener('keydown', onKey)
      window.removeEventListener('resize', onResize)
    }
  }, [open])

  const linkClass = ({ isActive }) =>
    `group relative block overflow-hidden ${
      isActive ? 'text-[#a5b99a]' : 'text-white/60'
    }`

  return (
    <>
      <header
        className={`fixed top-0 left-0 w-full z-50 border-b transition-all duration-300 ${
          scrolled
            ? 'bg-[#0b110e]/85 backdrop-blur-md border-white/10'
            : 'bg-transparent border-white/10'
        }`}
      >
        <nav
          className={`container-main flex items-center justify-between transition-all duration-300 ${
            scrolled ? 'h-20' : 'h-24'
          }`}
        >
          {/* Logo */}
          <Link
            to="/"
            onClick={() => setOpen(false)}
            className="flex items-center gap-3"
          >
            <Leaf size={28} className="text-[#a5b99a]" />

            <span className="text-xl font-semibold tracking-[4px]">
              VERDANT<span className="text-[#a5b99a]">.</span>
            </span>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center gap-10 text-sm">
            {links.map(([name, path]) => (
              <NavLink
                key={path}
                to={path}
                end={path === '/'}
                className={linkClass}
              >
                {({ isActive }) => (
                  <>
                    <span className="block transition-transform duration-500 ease-[cubic-bezier(0.76,0,0.24,1)] group-hover:-translate-y-full">
                      {name}
                    </span>

                    <span
                      aria-hidden="true"
                      className={`absolute inset-0 block translate-y-full transition-transform duration-500 ease-[cubic-bezier(0.76,0,0.24,1)] group-hover:translate-y-0 ${
                        isActive ? 'text-[#a5b99a]' : 'text-[#a5b99a]'
                      }`}
                    >
                      {name}
                    </span>
                  </>
                )}
              </NavLink>
            ))}
          </div>

          {/* Let's Talk Button */}
          <Link
            to="/contact"
            className="group hidden md:flex items-center gap-3 bg-[#a5b99a] text-[#0b110e] px-6 py-3 text-sm font-semibold hover:bg-white transition"
          >
            Let's Talk

            <ArrowUpRight
              size={17}
              className="transition-transform duration-300 group-hover:rotate-45"
            />
          </Link>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setOpen(!open)}
            className="md:hidden relative grid h-11 w-11 place-items-center text-white"
            aria-label={open ? 'Close menu' : 'Open menu'}
            aria-expanded={open}
            aria-controls="mobile-menu"
          >
            <span
              className={`absolute h-[2px] w-7 bg-current transition-all duration-500 ${
                open ? 'rotate-45' : '-translate-y-[5px]'
              }`}
            />

            <span
              className={`absolute h-[2px] w-7 bg-current transition-all duration-500 ${
                open ? '-rotate-45' : 'translate-y-[5px]'
              }`}
            />
          </button>
        </nav>
      </header>

      {/* Mobile Full Screen Menu */}
      <div
        id="mobile-menu"
        ref={menuRef}
        className="md:hidden fixed inset-0 z-40 bg-[#07100b] pt-28 pb-10 px-[5%] flex flex-col justify-between"
      >
        <nav className="flex flex-col gap-2">
          {links.map(([name, path]) => (
            <div key={path} className="overflow-hidden">
              <NavLink
                to={path}
                end={path === '/'}
                onClick={() => setOpen(false)}
                className={({ isActive }) =>
                  `m-link block py-2 text-5xl font-light leading-tight transition-colors ${
                    isActive
                      ? 'text-[#a5b99a]'
                      : 'text-white/90 hover:text-[#a5b99a]'
                  }`
                }
              >
                {name}
              </NavLink>
            </div>
          ))}
        </nav>

        <div className="flex flex-col gap-6">
          <p className="m-fade max-w-xs text-sm leading-7 text-white/45">
            Landscape design, garden styling and plant care for extraordinary outdoor living.
          </p>

          <Link
            to="/contact"
            onClick={() => setOpen(false)}
            className="m-fade group flex items-center justify-between bg-[#a5b99a] px-7 py-5 text-sm font-semibold text-[#0b110e]"
          >
            Let's Talk

            <ArrowUpRight
              size={18}
              className="transition-transform duration-300 group-hover:rotate-45"
            />
          </Link>
        </div>
      </div>
    </>
  )
}
