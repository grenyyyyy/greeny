import { Link } from 'react-router-dom'
import { ArrowUpRight } from 'lucide-react'

export default function CtaBand({
  title = 'Have a space in mind?',
  text = 'Tell us about your garden and we will get back to you with ideas.',
}) {
  return (
    <section className="bg-[#0b110e] py-24 md:py-32">
      <div className="container-main">
        <div className="reveal flex flex-col gap-10 border-t border-white/10 pt-16 md:flex-row md:items-end md:justify-between">
          <div>
            <h2 className="max-w-2xl text-5xl md:text-7xl leading-[0.95]">{title}</h2>
            <p className="mt-6 max-w-md text-sm leading-7 text-white/50">{text}</p>
          </div>

          <Link
            to="/contact"
            className="group inline-flex w-fit items-center gap-4 rounded-full bg-[#a5b99a] py-4 pl-8 pr-5 text-sm font-semibold text-black transition hover:bg-white"
          >
            Let's Talk
            <span className="grid h-8 w-8 place-items-center rounded-full bg-black/90 text-[#a5b99a] transition group-hover:rotate-45">
              <ArrowUpRight size={16} />
            </span>
          </Link>
        </div>
      </div>
    </section>
  )
}