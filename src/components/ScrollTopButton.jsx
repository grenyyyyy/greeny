import { useEffect, useState } from 'react'
import { ArrowUp } from 'lucide-react'

const SHOW_AFTER = 600 // px scrolled before the button appears
const R = 22
const CIRCUMFERENCE = 2 * Math.PI * R

export default function ScrollTopButton() {
  const [visible, setVisible] = useState(false)
  const [progress, setProgress] = useState(0)

  useEffect(() => {
    let ticking = false

    const update = () => {
      const max = document.documentElement.scrollHeight - window.innerHeight
      const y = window.scrollY
      setVisible(y > SHOW_AFTER)
      setProgress(max > 0 ? Math.min(1, y / max) : 0)
      ticking = false
    }

    const onScroll = () => {
      if (!ticking) {
        ticking = true
        requestAnimationFrame(update)
      }
    }

    update()
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onScroll)
    return () => {
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onScroll)
    }
  }, [])

  const goTop = () => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    window.scrollTo({ top: 0, behavior: reduced ? 'auto' : 'smooth' })
  }

  return (
    <button
      type="button"
      onClick={goTop}
      aria-label="Scroll to top"
      aria-hidden={!visible}
      tabIndex={visible ? 0 : -1}
      className={`group fixed bottom-6 right-6 md:bottom-10 md:right-10 z-30 grid h-14 w-14 place-items-center rounded-full bg-[#0b110e]/80 backdrop-blur-md border border-white/10 transition-all duration-500 hover:bg-[#a5b99a] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#a5b99a] ${
        visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6 pointer-events-none'
      }`}
    >
      {/* scroll progress ring */}
      <svg className="absolute inset-0 -rotate-90" viewBox="0 0 56 56" fill="none" aria-hidden="true">
        <circle cx="28" cy="28" r={R} stroke="currentColor" strokeWidth="2" className="text-white/10" />
        <circle
          cx="28"
          cy="28"
          r={R}
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeDasharray={CIRCUMFERENCE}
          strokeDashoffset={CIRCUMFERENCE * (1 - progress)}
          className="text-[#a5b99a] transition-colors duration-300 group-hover:text-[#0b110e]"
        />
      </svg>

      <ArrowUp
        size={20}
        className="text-[#a5b99a] transition-all duration-300 group-hover:-translate-y-0.5 group-hover:text-[#0b110e]"
      />
    </button>
  )
}