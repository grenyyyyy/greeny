
import { Leaf, ArrowUpRight } from 'lucide-react'

const Footer = () => {
  return (
    <footer className="bg-[#0b110e] border-t border-white/10 pt-20 pb-8">
      <div className="container-main">
        <div className="grid md:grid-cols-2 gap-12 pb-16">
          <div>
            <div className="flex items-center gap-2 mb-6">
              <Leaf className="text-[#a5b99a]" size={25} />
              <span className="text-2xl tracking-[5px] font-semibold">
                VERDANT
              </span>
            </div>

            <h2 className="text-5xl md:text-6xl leading-tight mb-6">
              Let's create something
              <span className="green-text italic"> beautiful.</span>
            </h2>

            <a
              href="mailto:hello@example.com"
              className="inline-flex items-center gap-3 bg-[#a5b99a] text-[#0b110e] px-7 py-4 rounded-full font-semibold hover:bg-white transition"
            >
              Start a Project
              <ArrowUpRight size={18} />
            </a>
          </div>

          <div className="grid grid-cols-2 gap-8 md:pl-20">
            <div>
              <h3 className="text-[#a5b99a] text-sm tracking-widest mb-6">
                EXPLORE
              </h3>
              <div className="flex flex-col gap-4 text-white/60">
                <a href="#home" className="hover:text-white">Home</a>
                <a href="#about" className="hover:text-white">About</a>
                <a href="#services" className="hover:text-white">Services</a>
                <a href="#projects" className="hover:text-white">Projects</a>
              </div>
            </div>

            <div>
              <h3 className="text-[#a5b99a] text-sm tracking-widest mb-6">
                SOCIAL
              </h3>
              <div className="flex flex-col gap-4 text-white/60">
                <a href="#" className="hover:text-white">Instagram ↗</a>
                <a href="#" className="hover:text-white">Facebook ↗</a>
                <a href="#" className="hover:text-white">Pinterest ↗</a>
              </div>
            </div>
          </div>
        </div>

        <div className="border-t border-white/10 pt-7 flex flex-col md:flex-row justify-between gap-4 text-white/40 text-sm">
          <p>© {new Date().getFullYear()} VERDANT. All rights reserved.</p>
          <p>Designed with nature in mind.</p>
        </div>
      </div>
    </footer>
  )
}

export default Footer
