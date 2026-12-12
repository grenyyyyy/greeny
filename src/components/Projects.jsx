
import { ArrowUpRight } from 'lucide-react'

const projects = [
  {
    title: 'The Forest Residence',
    category: 'RESIDENTIAL GARDEN',
    image: 'https://images.unsplash.com/photo-1441974231531-c6227db76b6e?w=1400&q=90'
  },
  {
    title: 'Botanical Escape',
    category: 'BOTANICAL LANDSCAPE',
    image: 'https://images.unsplash.com/photo-1416879595882-3373a0480b5b?w=1400&q=90'
  },
  {
    title: 'Green Sanctuary',
    category: 'OUTDOOR LIVING',
    image: 'https://images.unsplash.com/photo-1470252649378-9c29740c9fa8?w=1400&q=90'
  },
  {
    title: 'Zen Garden',
    category: 'MINIMAL GARDEN',
    image: 'https://images.unsplash.com/photo-1511497584788-876760111969?w=1400&q=90'
  }
]

export default function Projects() {
  return (
    <section id="projects" className="py-28 md:py-36">
      <div className="container-main">

        <p className="section-label mb-7">03 — SELECTED WORK</p>

        <div className="flex flex-col md:flex-row justify-between md:items-end gap-6 mb-16">
          <h2 className="text-6xl md:text-8xl">
            Our <span className="italic green-text">Projects.</span>
          </h2>

          <p className="text-sm text-white/50 max-w-sm leading-7">
            A collection of spaces shaped by nature,
            creativity and thoughtful design.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-7">
          {projects.map((project, index) => (
            <article
              key={project.title}
              className={`group ${index === 0 ? 'md:col-span-2' : ''}`}
            >
              <div className={`relative overflow-hidden ${
                index === 0
                  ? 'h-[350px] md:h-[600px]'
                  : 'h-[350px] md:h-[430px]'
              }`}>

                <img
                  src={project.image}
                  alt={project.title}
                  loading="lazy"
                  className="w-full h-full object-cover transition duration-1000 group-hover:scale-105"
                />

                <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/10 to-transparent" />

                <div className="absolute bottom-0 left-0 right-0 p-7 md:p-10 flex justify-between items-end gap-4">

                  <div>
                    <p className="text-[#b4c7a9] text-[10px] tracking-[3px] mb-3">
                      {project.category}
                    </p>

                    <h3 className="text-3xl md:text-5xl">
                      {project.title}
                    </h3>
                  </div>

                  <div className="rounded-full border border-white/40 p-4 group-hover:bg-[#a5b99a] group-hover:text-black transition">
                    <ArrowUpRight size={22} />
                  </div>

                </div>
              </div>
            </article>
          ))}
        </div>

      </div>
    </section>
  )
}
