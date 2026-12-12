
import CtaBand from '../components/CtaBand'
import PageBanner from './PageBanner'
import { PHOTOS } from './Photos'

const values = [
  {
    title: 'Nature leads',
    text: 'We start with the soil, the light and the plants that already belong there, then design around them.',
  },
  {
    title: 'Built to last',
    text: 'Good materials, honest craft and planting that matures well, so the garden gets better every year.',
  },
  {
    title: 'Made for living',
    text: 'A garden is for using. We plan spaces for sitting, cooking, playing and doing nothing at all.',
  },
]

const steps = [
  { title: 'Listen', text: 'We visit the site and learn how you want to use the space.' },
  { title: 'Design', text: 'Layouts, planting and materials come together in a clear plan.' },
  { title: 'Build', text: 'Our team brings the plan to life with careful, tidy work.' },
  { title: 'Care', text: 'We help the garden settle in and keep it healthy as it grows.' },
]

export default function AboutPage() {
  return (
    <>
      <PageBanner
        crumb="About"
        label="ABOUT VERDANT"
        title={<>Our <span className="italic green-text">Story.</span></>}
        text="A landscape studio that believes the best gardens feel like they were always there."
        image={PHOTOS.forest}
      />

      {/* Who we are */}
      <section className="bg-[#0b110e] py-28 md:py-36">
        <div className="container-main grid items-center gap-16 lg:grid-cols-12">
          <div className="reveal mx-auto w-full max-w-sm lg:col-span-5">
            <div className="aspect-[3/4] rounded-t-full border border-[#a5b99a]/40 p-2">
              <img
                src={PHOTOS.garden}
                alt="A garden designed by Verdant"
                className="h-full w-full rounded-t-full bg-[#1b2a20] object-cover"
                onError={(e) => (e.currentTarget.style.display = 'none')}
              />
            </div>
          </div>

          <div className="lg:col-span-7">
            <p className="section-label mb-7">WHO WE ARE</p>
            <h2 className="reveal text-5xl md:text-7xl leading-[0.95]">
              Gardens that feel <span className="italic green-text">natural.</span>
            </h2>
            <div className="reveal mt-10 max-w-xl space-y-6 leading-8 text-white/60">
              <p>
                Verdant designs and looks after outdoor spaces where natural beauty meets timeless
                architecture. We work with homes, courtyards and open land, and we treat every
                project as its own place with its own character.
              </p>
              <p>
                Our approach is simple: understand the site, choose plants that suit it, and build
                something that looks calm on day one and richer every season after.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="bg-[#111a14] py-28 md:py-36">
        <div className="container-main">
          <p className="section-label mb-7">WHAT WE BELIEVE</p>
          <h2 className="reveal mb-16 max-w-3xl text-5xl md:text-7xl leading-[0.95]">
            Simple ideas, <span className="italic green-text">carefully kept.</span>
          </h2>

          <div className="grid border-t border-white/10 md:grid-cols-3">
            {values.map((v) => (
              <article
                key={v.title}
                className="reveal border-b border-white/10 p-8 transition duration-500 hover:bg-[#1b2a20] md:border-r md:last:border-r-0"
              >
                <h3 className="mb-5 text-3xl">{v.title}</h3>
                <p className="text-sm leading-7 text-white/45">{v.text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Process: a real sequence, so numbered */}
      <section className="bg-[#0b110e] py-28 md:py-36">
        <div className="container-main">
          <p className="section-label mb-7">HOW WE WORK</p>
          <h2 className="reveal mb-16 text-5xl md:text-7xl leading-[0.95]">
            From first visit to <span className="italic green-text">full bloom.</span>
          </h2>

          <ol className="grid border-t border-white/10 sm:grid-cols-2 lg:grid-cols-4">
            {steps.map((s, i) => (
              <li
                key={s.title}
                className="reveal border-b border-white/10 p-8 lg:border-r lg:last:border-r-0"
              >
                <span className="text-xs text-[#a5b99a]">{String(i + 1).padStart(2, '0')}</span>
                <h3 className="mb-4 mt-10 text-3xl">{s.title}</h3>
                <p className="text-sm leading-7 text-white/45">{s.text}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <CtaBand />
    </>
  )
}