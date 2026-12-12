
import { ArrowDown, ArrowUpRight } from 'lucide-react'

export default function Hero() {
  return (
    <section id="home" className="relative min-h-screen flex items-center overflow-hidden">

      <img
        src="https://images.unsplash.com/photo-1441974231531-c6227db76b6e?w=2200&q=90"
        alt="Forest landscape"
        className="absolute inset-0 w-full h-full object-cover"
      />

      <div className="absolute inset-0 bg-gradient-to-r from-[#07100b] via-[#07100b]/80 to-transparent" />
      <div className="absolute inset-0 bg-gradient-to-t from-[#0b110e] via-transparent to-black/20" />

      <div className="container-main relative z-10 pt-32 pb-20">

        <p className="hero-content section-label mb-9">
          LANDSCAPE DESIGN · NATURE · LIVING
        </p>

        <h1 className="hero-content text-7xl md:text-[120px] leading-[0.85] max-w-5xl">
          Where Nature
          <br />
          Meets <span className="italic green-text">Elegance.</span>
        </h1>

        <p className="hero-content text-white/60 max-w-lg mt-10 leading-8">
          Creating extraordinary outdoor spaces where
          natural beauty meets timeless architecture.
          Experience the art of living with nature.
        </p>

        <div className="hero-content flex flex-wrap gap-5 mt-10">
          <a href="#projects" className="flex items-center gap-4 bg-[#a5b99a] text-black px-7 py-4 text-sm font-semibold hover:bg-white transition">
            Explore Projects <ArrowUpRight size={18} />
          </a>

          <a href="#about" className="border border-white/30 px-7 py-4 text-sm hover:bg-white hover:text-black transition">
            Discover More
          </a>
        </div>

        <div className="mt-24 flex items-center gap-4 text-white/50 text-xs tracking-[3px]">
          <ArrowDown size={16} />
          SCROLL TO EXPLORE
        </div>

      </div>
    </section>
  )
}
