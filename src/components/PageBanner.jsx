import { Link } from 'react-router-dom'

export default function PageBanner({ crumb, label, title, text, image }) {
  return (
    <section className="relative flex min-h-[62vh] md:min-h-[70vh] items-end overflow-hidden bg-[#07100b]">
      <img src={image} alt="" className="absolute inset-0 h-full w-full object-cover" />
      <div className="absolute inset-0 bg-gradient-to-r from-[#07100b] via-[#07100b]/80 to-transparent" />
      <div className="absolute inset-0 bg-gradient-to-t from-[#0b110e] via-transparent to-black/20" />

      <div className="container-main relative z-10 pb-16 pt-40 md:pb-24">
        <nav aria-label="Breadcrumb" className="hero-content mb-8 flex items-center gap-3 text-xs text-white/50">
          <Link to="/" className="transition hover:text-[#a5b99a]">Home</Link>
          <span aria-hidden="true">/</span>
          <span className="text-white/80">{crumb}</span>
        </nav>

        <p className="hero-content section-label mb-6">{label}</p>

        <h1 className="hero-content max-w-4xl text-6xl md:text-8xl leading-[0.9]">{title}</h1>

        {text && (
          <p className="hero-content mt-8 max-w-lg leading-8 text-white/60">{text}</p>
        )}
      </div>
    </section>
  )
}