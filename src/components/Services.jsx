
import { Leaf, Flower2, Trees, Sprout, ArrowUpRight } from 'lucide-react'

const services = [
  {
    number: '01',
    icon: Trees,
    title: 'Landscape Design',
    description: 'Beautiful outdoor spaces designed around nature and architecture.'
  },
  {
    number: '02',
    icon: Flower2,
    title: 'Garden Styling',
    description: 'Carefully curated plants, textures and botanical arrangements.'
  },
  {
    number: '03',
    icon: Sprout,
    title: 'Garden Planning',
    description: 'Sustainable gardens that grow beautifully over time.'
  },
  {
    number: '04',
    icon: Leaf,
    title: 'Plant Care',
    description: 'Professional care and maintenance for your green spaces.'
  }
]

export default function Services() {
  return (
    <section id="services" className="py-28 md:py-36 bg-[#111a14]">
      <div className="container-main">

        <p className="section-label mb-7">02 — WHAT WE DO</p>

        <div className="flex flex-col md:flex-row justify-between md:items-end gap-7 mb-16">
          <h2 className="text-6xl md:text-8xl">
            Our <span className="italic green-text">Expertise.</span>
          </h2>

          <p className="text-white/50 max-w-sm text-sm leading-7">
            Thoughtful garden design and professional landscaping
            for extraordinary outdoor living.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 border-t border-white/10">
          {services.map((service) => {
            const Icon = service.icon

            return (
              <article
                key={service.number}
                className="service-card p-8 border-b border-white/10 lg:border-r lg:last:border-r-0 group hover:bg-[#1b2a20] transition duration-500"
              >
                <div className="flex justify-between items-center">
                  <span className="text-white/30 text-xs">
                    {service.number}
                  </span>
                  <ArrowUpRight size={19} className="text-white/30 group-hover:text-[#a5b99a]" />
                </div>

                <Icon size={38} strokeWidth={1.2}
                  className="text-[#a5b99a] my-12 group-hover:scale-110 transition duration-500" />

                <h3 className="text-3xl mb-5">{service.title}</h3>

                <p className="text-sm text-white/45 leading-7">
                  {service.description}
                </p>
              </article>
            )
          })}
        </div>

      </div>
    </section>
  )
}
