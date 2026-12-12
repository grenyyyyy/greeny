import { useState } from 'react'
import { Mail, Phone, MapPin, Clock } from 'lucide-react'
import PageBanner from './PageBanner'
import { PHOTOS } from './Photos'

/* ---------- EDIT THESE ---------- */
const CONTACT = {
  email: 'hello@yourdomain.com',
  phone: '+91 00000 00000',
  address: 'Your studio address, City',
  hours: 'Mon to Sat, 9:00 to 18:00',
}

// Static site: leave '' and the form opens the visitor's email app.
// To receive messages directly, create a free form at formspree.io and paste its link here,
// for example 'https://formspree.io/f/xxxxxxxx'
const FORM_ENDPOINT = ''

const SERVICES = ['Landscape Design', 'Garden Styling', 'Garden Planning', 'Plant Care', 'Something else']

const empty = { name: '', email: '', phone: '', service: '', message: '' }

const fieldClass =
  'w-full border-b border-white/20 bg-transparent py-4 text-white outline-none transition placeholder:text-white/30 focus:border-[#a5b99a]'

function Field({ id, label, error, children }) {
  return (
    <div>
      <label htmlFor={id} className="mb-1 block text-xs text-white/50">
        {label}
      </label>
      {children}
      {error && (
        <p id={`${id}-error`} className="mt-2 text-xs text-[#e6a5a5]">
          {error}
        </p>
      )}
    </div>
  )
}

export default function ContactPage() {
  const [values, setValues] = useState(empty)
  const [errors, setErrors] = useState({})
  const [status, setStatus] = useState('idle') // idle | sending | sent | error

  const change = (e) => {
    const { name, value } = e.target
    setValues((v) => ({ ...v, [name]: value }))
    if (errors[name]) setErrors((er) => ({ ...er, [name]: '' }))
  }

  const validate = () => {
    const er = {}
    if (!values.name.trim()) er.name = 'Please enter your name.'
    if (!values.email.trim()) er.email = 'Please enter your email.'
    else if (!/^\S+@\S+\.\S+$/.test(values.email)) er.email = 'This email does not look right.'
    if (!values.message.trim()) er.message = 'Please tell us a little about your project.'
    return er
  }

  const submit = async (e) => {
    e.preventDefault()
    const er = validate()
    setErrors(er)
    if (Object.keys(er).length) return

    if (FORM_ENDPOINT) {
      setStatus('sending')
      try {
        const res = await fetch(FORM_ENDPOINT, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
          body: JSON.stringify(values),
        })
        if (!res.ok) throw new Error('Request failed')
        setStatus('sent')
        setValues(empty)
      } catch {
        setStatus('error')
      }
      return
    }

    // no endpoint: open the visitor's email app with the message ready
    const body = [
      `Name: ${values.name}`,
      `Email: ${values.email}`,
      values.phone && `Phone: ${values.phone}`,
      values.service && `Interested in: ${values.service}`,
      '',
      values.message,
    ]
      .filter((line) => line !== '' || true)
      .filter(Boolean)
      .join('\n')

    window.location.href = `mailto:${CONTACT.email}?subject=${encodeURIComponent(
      'Project enquiry from ' + values.name
    )}&body=${encodeURIComponent(body)}`
    setStatus('sent')
  }

  const info = [
    { icon: Mail, label: 'Email', value: CONTACT.email, href: `mailto:${CONTACT.email}` },
    { icon: Phone, label: 'Phone', value: CONTACT.phone, href: `tel:${CONTACT.phone.replace(/\s/g, '')}` },
    { icon: MapPin, label: 'Studio', value: CONTACT.address },
    { icon: Clock, label: 'Hours', value: CONTACT.hours },
  ]

  return (
    <>
      <PageBanner
        crumb="Contact"
        label="GET IN TOUCH"
        title={<>Let&apos;s <span className="italic green-text">Talk.</span></>}
        text="Tell us about your space. We read every message and reply personally."
        image={PHOTOS.forest}
      />

      <section className="bg-[#0b110e] py-24 md:py-32">
        <div className="container-main grid gap-20 lg:grid-cols-12">
          {/* Details */}
          <div className="lg:col-span-5">
            <h2 className="reveal text-4xl md:text-5xl leading-[1]">
              Visit, call or <span className="italic green-text">write.</span>
            </h2>

            <ul className="reveal mt-12 border-t border-white/10">
              {info.map(({ icon: Icon, label, value, href }) => (
                <li key={label} className="flex items-start gap-5 border-b border-white/10 py-6">
                  <Icon size={22} strokeWidth={1.4} className="mt-1 shrink-0 text-[#a5b99a]" />
                  <div>
                    <p className="mb-1 text-xs text-white/40">{label}</p>
                    {href ? (
                      <a href={href} className="transition hover:text-[#a5b99a]">
                        {value}
                      </a>
                    ) : (
                      <p>{value}</p>
                    )}
                  </div>
                </li>
              ))}
            </ul>
          </div>

          {/* Form */}
          <form onSubmit={submit} noValidate className="reveal space-y-8 lg:col-span-7">
            <div className="grid gap-8 md:grid-cols-2">
              <Field id="name" label="Your name" error={errors.name}>
                <input
                  id="name"
                  name="name"
                  value={values.name}
                  onChange={change}
                  autoComplete="name"
                  placeholder="Full name"
                  aria-invalid={!!errors.name}
                  aria-describedby={errors.name ? 'name-error' : undefined}
                  className={fieldClass}
                />
              </Field>

              <Field id="email" label="Email" error={errors.email}>
                <input
                  id="email"
                  name="email"
                  type="email"
                  value={values.email}
                  onChange={change}
                  autoComplete="email"
                  placeholder="you@example.com"
                  aria-invalid={!!errors.email}
                  aria-describedby={errors.email ? 'email-error' : undefined}
                  className={fieldClass}
                />
              </Field>
            </div>

            <div className="grid gap-8 md:grid-cols-2">
              <Field id="phone" label="Phone (optional)">
                <input
                  id="phone"
                  name="phone"
                  type="tel"
                  value={values.phone}
                  onChange={change}
                  autoComplete="tel"
                  placeholder="+91"
                  className={fieldClass}
                />
              </Field>

              <Field id="service" label="What do you need?">
                <select
                  id="service"
                  name="service"
                  value={values.service}
                  onChange={change}
                  className={`${fieldClass} [&>option]:bg-[#0b110e]`}
                >
                  <option value="">Choose a service</option>
                  {SERVICES.map((s) => (
                    <option key={s} value={s}>
                      {s}
                    </option>
                  ))}
                </select>
              </Field>
            </div>

            <Field id="message" label="Tell us about your project" error={errors.message}>
              <textarea
                id="message"
                name="message"
                rows={5}
                value={values.message}
                onChange={change}
                placeholder="Size of the space, what you have in mind, timing..."
                aria-invalid={!!errors.message}
                aria-describedby={errors.message ? 'message-error' : undefined}
                className={`${fieldClass} resize-none`}
              />
            </Field>

            <div className="flex flex-wrap items-center gap-6 pt-2">
              <button
                type="submit"
                disabled={status === 'sending'}
                className="rounded-full bg-[#a5b99a] px-10 py-4 text-sm font-semibold text-black transition hover:bg-white disabled:opacity-60"
              >
                {status === 'sending' ? 'Sending...' : 'Send message'}
              </button>

              <p role="status" aria-live="polite" className="text-sm">
                {status === 'sent' && (
                  <span className="text-[#a5b99a]">
                    {FORM_ENDPOINT
                      ? 'Thank you. Your message is on its way and we will reply soon.'
                      : 'Your email app should open with the message ready to send.'}
                  </span>
                )}
                {status === 'error' && (
                  <span className="text-[#e6a5a5]">
                    Something went wrong. Please try again or email us directly.
                  </span>
                )}
              </p>
            </div>
          </form>
        </div>
      </section>
    </>
  )
}