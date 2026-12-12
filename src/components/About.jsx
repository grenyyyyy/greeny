
import { ArrowUpRight } from 'lucide-react'

export default function About() {
  return (
    <section id="about" className="py-28 md:py-36">
      <div className="container-main grid md:grid-cols-2 gap-16 items-center">

        <div className="relative">
          <img
            src="https://images.unsplash.com/photo-1416879595882-3373a0480b5b?w=1200&q=90"
            alt="Botanical garden"
            className="h-[450px] md:h-[620px] w-full object-cover"
            loading="lazy"
          />

          <div className="absolute -bottom-7 -right-4 bg-[#26372b] p-9">
            <p className="text-5xl font-serif text-[#a5b99a]">100%</p>
            <p className="text-[10px] tracking-[3px] text-white/60 mt-2">
              NATURE INSPIRED
            </p>
          </div>
        </div>

        <div className="md:pl-8">
          <p className="section-label mb-8">01 — OUR PHILOSOPHY</p>

          <h2 className="text-6xl md:text-8xl leading-[0.95]">
            Nature is our
            <span className="italic green-text"> greatest </span>
            inspiration.
          </h2>

          <p className="text-white/50 leading-8 mt-9">
            We believe every outdoor space has a story.
            Our approach combines natural beauty, thoughtful
            design and sustainable landscaping to create
            environments that feel timeless.
          </p>

          <a href="#services" className="inline-flex items-center gap-4 mt-10 text-[#a5b99a] border-b border-[#a5b99a]/50 pb-3 text-sm">
            Discover Our Approach <ArrowUpRight size={18} />
          </a>
        </div>

      </div>
    </section>
  )
}
