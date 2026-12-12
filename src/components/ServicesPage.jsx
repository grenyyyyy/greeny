import { useState } from 'react'
import { Plus } from 'lucide-react'

import CtaBand from '../components/CtaBand'
import PageBanner from './PageBanner'
import { PHOTOS } from './Photos'

const services = [
  {
    title: 'Landscape Design',
    text: 'Outdoor spaces planned around the land, the architecture and the way you live. Paths, levels, planting and light come together as one calm whole.',
    includes: ['Site visit and survey', 'Concept layouts and mood boards', 'Planting and materials plan', 'Lighting and water features'],
    image: PHOTOS.garden,
  },
  {
    title: 'Garden Styling',
    text: 'Plants, textures and colour chosen with care, so every bed has a point of view through the seasons.',
    includes: ['Plant selection and sourcing', 'Container and bed styling', 'Seasonal colour planning', 'Finishing touches'],
    image: PHOTOS.living,
  },
  {
    title: 'Garden Planning',
    text: 'A long-term plan for gardens that grow well and ask for less over time.',
    includes: ['Soil and sunlight check', 'Water-wise planting', 'Phased planting schedule', 'Low-maintenance choices'],
    image: PHOTOS.forest,
  },
  {
    title: 'Plant Care',
    text: 'Regular care so your garden stays healthy and keeps looking the way it was designed.',
    includes: ['Pruning and shaping', 'Feeding and pest care', 'Seasonal clean-ups', 'Replacing and refreshing plants'],
    image: PHOTOS.path,
  },
]

const faqs = [
  {
    q: 'How does a project start?',
    a: 'We begin with a conversation and a site visit. After that we share a clear proposal with the scope, the plan and the timeline.',
  },
  {
    q: 'Can you work with a small space?',
    a: 'Yes. Balconies, courtyards and small terraces are some of our favourite spaces, because every plant counts.',
  },
  {
    q: 'Do you look after the garden after it is built?',
    a: 'We do. Our plant care service keeps new gardens settling in well and old ones looking their best.',
  },
  {
    q: 'How long does a project take?',
    a: 'It depends on the size and the complexity. We give you a realistic timeline once we have seen the site.',
  },
]

export default function ServicesPage() {
  const [openIndex, setOpenIndex] = useState(0)

  return (
    <>
      <PageBanner
        crumb="Services"
        label="WHAT WE DO"
        title={<>Our <span className="italic green-text">Expertise.</span></>}
        text="Thoughtful garden design and professional landscaping for extraordinary outdoor living."
        image={PHOTOS.garden}
      />

      {/* One row per service */}
      <section className="bg-[#0b110e] py-24 md:py-32">
        <div className="container-main space-y-24 md:space-y-32">
          {services.map((s, i) => (
            <article key={s.title} className="grid items-center gap-12 lg:grid-cols-12 lg:gap-16">
              <div className={`reveal mx-auto w-full max-w-sm lg:col-span-5 ${i % 2 ? 'lg:order-2' : ''}`}>
                <div className="aspect-[4/5] rounded-t-full border border-[#a5b99a]/40 p-2">
                  <img
                    src={s.image}
                    alt={s.title}
                    className="h-full w-full rounded-t-full bg-[#1b2a20] object-cover"
                    onError={(e) => (e.currentTarget.style.display = 'none')}
                  />
                </div>
              </div>

              <div className={`lg:col-span-7 ${i % 2 ? 'lg:order-1' : ''}`}>
                <h2 className="reveal text-5xl md:text-6xl leading-[0.95]">{s.title}</h2>
                <p className="reveal mt-6 max-w-xl leading-8 text-white/60">{s.text}</p>

                <ul className="reveal mt-10 grid max-w-xl gap-x-10 border-t border-white/10 sm:grid-cols-2">
                  {s.includes.map((item) => (
                    <li key={item} className="border-b border-white/10 py-4 text-sm text-white/70">
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* FAQ */}
      <section className="bg-[#111a14] py-28 md:py-36">
        <div className="container-main grid gap-16 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <p className="section-label mb-7">GOOD TO KNOW</p>
            <h2 className="reveal text-5xl md:text-6xl leading-[0.95]">
              Common <span className="italic green-text">questions.</span>
            </h2>
          </div>

          <div className="reveal border-t border-white/10 lg:col-span-7">
            {faqs.map((f, i) => {
              const open = openIndex === i
              return (
                <div key={f.q} className="border-b border-white/10">
                  <button
                    type="button"
                    onClick={() => setOpenIndex(open ? -1 : i)}
                    aria-expanded={open}
                    className="flex w-full items-center justify-between gap-6 py-6 text-left text-xl transition hover:text-[#a5b99a]"
                  >
                    {f.q}
                    <Plus
                      size={22}
                      className={`shrink-0 text-[#a5b99a] transition-transform duration-500 ${open ? 'rotate-45' : ''}`}
                    />
                  </button>
                  <div
                    className={`grid transition-[grid-template-rows] duration-500 ease-[cubic-bezier(0.76,0,0.24,1)] ${
                      open ? 'grid-rows-[1fr]' : 'grid-rows-[0fr]'
                    }`}
                  >
                    <div className="overflow-hidden">
                      <p className="max-w-xl pb-6 text-sm leading-7 text-white/50">{f.a}</p>
                    </div>
                  </div>
                </div>
              )
            })}
          </div>
        </div>
      </section>

      <CtaBand />
    </>
  )
}