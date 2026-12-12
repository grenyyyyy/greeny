import { useEffect, useRef, useState } from 'react'
import gsap from 'gsap'
import { ArrowUpRight } from 'lucide-react'

import CtaBand from '../components/CtaBand'


import PageBanner from './PageBanner'
import { PHOTOS } from "./Photos";

// Placeholder projects: change titles, types and photos to your real work
const projects = [
  { title: 'Woodland Retreat', type: 'Residential', image: PHOTOS.forest },
  { title: 'Courtyard Garden', type: 'Courtyard', image: PHOTOS.garden },
  { title: 'Outdoor Living', type: 'Residential', image: PHOTOS.living },
  { title: 'Garden Path', type: 'Landscape', image: PHOTOS.path },
  { title: 'Water Garden', type: 'Water', image: PHOTOS.pond },
  { title: 'Terrace Retreat', type: 'Terrace', image: PHOTOS.terrace },
]

const filters = ['All', ...new Set(projects.map((p) => p.type))]

export default function ProjectsPage() {
  const [filter, setFilter] = useState('All')
  const grid = useRef(null)

  const visible = filter === 'All' ? projects : projects.filter((p) => p.type === filter)

  // cards fade up whenever the filter changes
  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        '.project-item',
        { opacity: 0, y: 30 },
        { opacity: 1, y: 0, duration: 0.7, stagger: 0.08, ease: 'power3.out' }
      )
    }, grid)
    return () => ctx.revert()
  }, [filter])

  return (
    <>
      <PageBanner
        crumb="Projects"
        label="OUR WORK"
        title={<>Selected <span className="italic green-text">Projects.</span></>}
        text="Gardens, courtyards and outdoor spaces designed to feel at home in their place."
        image={PHOTOS.living}
      />

      <section className="bg-[#0b110e] py-24 md:py-32">
        <div className="container-main">
          {/* Filters */}
          <div className="mb-14 flex flex-wrap gap-3" role="tablist" aria-label="Filter projects">
            {filters.map((f) => (
              <button
                key={f}
                type="button"
                role="tab"
                aria-selected={filter === f}
                onClick={() => setFilter(f)}
                className={`rounded-full border px-6 py-2.5 text-sm transition ${
                  filter === f
                    ? 'border-[#a5b99a] bg-[#a5b99a] font-semibold text-black'
                    : 'border-white/20 text-white/70 hover:border-[#a5b99a] hover:text-[#a5b99a]'
                }`}
              >
                {f}
              </button>
            ))}
          </div>

          {/* Grid */}
          <div ref={grid} className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {visible.map((p) => (
              <article
                key={p.title}
                className="project-item group relative aspect-[4/5] overflow-hidden rounded-2xl bg-[#1b2a20]"
              >
                <img
                  src={p.image}
                  alt={p.title}
                  className="absolute inset-0 h-full w-full object-cover transition duration-700 group-hover:scale-105"
                  onError={(e) => (e.currentTarget.style.display = 'none')}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#07100b] via-[#07100b]/20 to-transparent" />

                <span className="absolute right-5 top-5 grid h-11 w-11 place-items-center rounded-full bg-[#a5b99a] text-black opacity-0 transition duration-500 group-hover:rotate-45 group-hover:opacity-100">
                  <ArrowUpRight size={18} />
                </span>

                <div className="absolute inset-x-0 bottom-0 p-7">
                  <p className="mb-2 text-xs text-[#a5b99a]">{p.type}</p>
                  <h3 className="text-3xl">{p.title}</h3>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <CtaBand title="Want a garden like this?" />
    </>
  )
}