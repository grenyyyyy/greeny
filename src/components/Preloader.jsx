
import { useEffect, useRef, useState } from 'react'
import gsap from 'gsap'
import { Leaf } from 'lucide-react'

const VIDEO = '/videos/garden-loader.mp4'

const POSTER =
  'https://images.unsplash.com/photo-1441974231531-c6227db76b6e?w=2200&q=90'

const projects = [
  {
    name: 'Courtyard Garden',
    image:
      'https://images.unsplash.com/photo-1416879595882-3373a0480b5b?w=900&q=85',
  },
  {
    name: 'Outdoor Living',
    image:
      'https://images.unsplash.com/photo-1558904541-efa843a96f01?w=900&q=85',
  },
]

const FULL = 0.8

export default function Preloader({ onDone }) {
  const root = useRef(null)
  const counter = useRef(null)
  const videoRef = useRef(null)

  const [videoOk, setVideoOk] = useState(true)
  const [gone, setGone] = useState(false)

  useEffect(() => {
    // Show only once per browser session
    if (sessionStorage.getItem('garden-preloader-shown')) {
      setGone(true)
      onDone?.()
      return
    }

    sessionStorage.setItem('garden-preloader-shown', 'true')

    document.body.style.overflow = 'hidden'

    const release = () => {
      document.body.style.overflow = ''
      setGone(true)
    }

    const reduced = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches

    if (reduced) {
      onDone?.()
      const timer = setTimeout(release, 200)

      return () => {
        clearTimeout(timer)
        document.body.style.overflow = ''
      }
    }

    let exit
    let intro
    let started = false
    let fallback

    const video = videoRef.current

    const onLoad = () => {
      exit?.play()
    }

    const start = () => {
      if (started || !intro) return

      started = true
      intro.play()
    }

    const ctx = gsap.context(() => {
      const scale = window.innerWidth < 768 ? 0.5 : 0.34

      gsap.set('.pl-late', {
        autoAlpha: 0,
        y: 25,
      })

      // EXIT ANIMATION
      exit = gsap.timeline({
        paused: true,
        onComplete: release,
      })

      exit
        .to(
          '.pl-late',
          {
            autoAlpha: 0,
            y: -15,
            duration: 0.25,
          },
          0
        )
        .to(
          '.pl-ui',
          {
            autoAlpha: 0,
            duration: 0.2,
          },
          0
        )
        .to(
          '.pl-frame',
          {
            scale: 1,
            borderRadius: 0,
            duration: 0.8,
            ease: 'expo.inOut',
          },
          0.1
        )
        .add(() => onDone?.(), 0.6)
        .to(
          root.current,
          {
            autoAlpha: 0,
            duration: 0.4,
          },
          0.65
        )

      // INTRO ANIMATION
      intro = gsap.timeline({
        paused: true,

        onUpdate: () => {
          if (counter.current) {
            counter.current.textContent = String(
              Math.round(intro.progress() * 100)
            ).padStart(2, '0')
          }
        },

        onComplete: () => {
          if (document.readyState === 'complete') {
            exit.play()
          } else {
            window.addEventListener('load', onLoad, {
              once: true,
            })
          }
        },
      })

      intro
        .fromTo(
          '.pl-media',
          {
            scale: 1.12,
          },
          {
            scale: 1,
            duration: 1.5,
            ease: 'power1.out',
          },
          0
        )
        .to(
          '.pl-vignette',
          {
            autoAlpha: 0,
            duration: 0.5,
          },
          0.3
        )
        .to(
          '.pl-frame',
          {
            scale,
            borderRadius: 30,
            duration: 0.8,
            ease: 'expo.inOut',
          },
          FULL
        )
        .to(
          '.pl-wordmark',
          {
            autoAlpha: 1,
            y: 0,
            duration: 0.5,
            ease: 'power3.out',
          },
          FULL + 0.5
        )
        .to(
          '.pl-thumb',
          {
            autoAlpha: 1,
            y: 0,
            stagger: 0.08,
            duration: 0.4,
            ease: 'power3.out',
          },
          FULL + 0.6
        )
        .to({}, { duration: 0.2 })
    }, root)

    // VIDEO READY CHECK
    if (video) {
      video.addEventListener('loadeddata', start, {
        once: true,
      })

      video.addEventListener('error', start, {
        once: true,
      })

      video.play?.().catch(() => {})

      if (video.readyState >= 2) {
        start()
      }
    }

    // Fallback if video takes too long
    fallback = setTimeout(start, 1800)

    return () => {
      clearTimeout(fallback)

      window.removeEventListener('load', onLoad)

      video?.removeEventListener('loadeddata', start)
      video?.removeEventListener('error', start)

      ctx.revert()

      document.body.style.overflow = ''
    }
  }, [onDone])

  if (gone) return null

  return (
    <div
      ref={root}
      role="status"
      aria-live="polite"
      aria-label="Loading"
      className="fixed inset-0 z-[100] bg-[#07100b] text-white"
    >
      {/* WORDMARK */}
      <div className="pl-late pl-wordmark invisible absolute inset-x-0 top-[11vh] md:top-[13vh] z-10 flex items-center justify-center gap-[2vw]">
        <Leaf className="w-[11vw] h-[11vw] md:w-[5vw] md:h-[5vw] text-[#a5b99a]" />

        <p className="text-[12vw] md:text-[7vw] font-black leading-none tracking-[0.06em]">
          VERDANT
          <span className="text-[#a5b99a]">.</span>
        </p>
      </div>

      {/* VIDEO FRAME */}
      <div className="pl-frame absolute inset-0 overflow-hidden will-change-transform bg-[#0b110e]">
        <div className="pl-media absolute inset-0 will-change-transform">
          <img
            src={POSTER}
            alt=""
            className="absolute inset-0 w-full h-full object-cover"
          />

          {videoOk && (
            <video
              ref={videoRef}
              src={VIDEO}
              poster={POSTER}
              autoPlay
              muted
              loop
              playsInline
              preload="auto"
              onError={() => setVideoOk(false)}
              className="absolute inset-0 w-full h-full object-cover"
            />
          )}
        </div>

        {/* OVERLAYS */}
        <div className="absolute inset-0 bg-gradient-to-r from-[#07100b] via-[#07100b]/80 to-transparent" />

        <div className="absolute inset-0 bg-gradient-to-t from-[#0b110e] via-transparent to-black/20" />

        <div className="pl-vignette absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_50%,#07100b_100%)]" />
      </div>

      {/* PROJECT THUMBNAILS */}
      <div className="absolute left-1/2 top-[78vh] md:top-[70vh] z-10 -translate-x-1/2 flex flex-col items-center gap-[1.5vh]">
        {projects.map((project) => (
          <div
            key={project.name}
            className="pl-late pl-thumb invisible relative w-[55vw] md:w-[26vw] h-[8vh] md:h-[11vh] overflow-hidden rounded-xl"
          >
            <img
              src={project.image}
              alt=""
              className="w-full h-full object-cover opacity-70"
            />

            <span className="absolute left-4 bottom-3 text-[10px] tracking-[3px]">
              {project.name.toUpperCase()}
            </span>
          </div>
        ))}
      </div>

      {/* LOADING COUNTER */}
      <p className="pl-ui absolute bottom-8 left-6 md:left-12 z-10 text-xs tracking-[3px] text-white/70">
        LOADING{' '}
        <span
          ref={counter}
          className="text-[#a5b99a] tabular-nums"
        >
          00
        </span>
        %
      </p>
    </div>
  )
}
