import { useState } from 'react'
import { useReveal } from '../hooks/useReveal'

const contactInfo = [
  {
    icon: (
      <svg width="22" height="22" viewBox="0 0 22 22" fill="none" stroke="#1e40af" strokeWidth="1.5" strokeLinecap="round">
        <path d="M3 8l9.5-5.5L22 8v10a2 2 0 01-2 2H5a2 2 0 01-2-2z" /><path d="M3 8l9 7 10-7" />
      </svg>
    ),
    label: 'Email',
    value: 'contacto@tuempresa.com',
    href: 'mailto:contacto@tuempresa.com',
  },
  {
    icon: (
      <svg width="22" height="22" viewBox="0 0 22 22" fill="none" stroke="#1e40af" strokeWidth="1.5" strokeLinecap="round">
        <path d="M3 9l9-7 9 7v11a2 2 0 01-2 2H5a2 2 0 01-2-2z" /><polyline points="9 22 9 12 13 12 13 22" />
      </svg>
    ),
    label: 'Ubicación',
    value: 'Buenos Aires, Argentina',
    href: '#',
  },
  {
    icon: (
      <svg width="22" height="22" viewBox="0 0 22 22" fill="none" stroke="#1e40af" strokeWidth="1.5" strokeLinecap="round">
        <path d="M3 12c0 8 6 10 9 10s9-2 9-10-4-11-9-11-9 3-9 11z" /><path d="M12 4v4l3 1.5" />
      </svg>
    ),
    label: 'Teléfono',
    value: '+54 11 XXXX XXXX',
    href: 'tel:+5411xxxxxxxx',
  },
]

export default function Contact() {
  const [ref, visible] = useReveal()
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    company: '',
    message: '',
  })
  const [submitted, setSubmitted] = useState(false)

  const handleChange = (e) => {
    const { name, value } = e.target
    setFormData(prev => ({
      ...prev,
      [name]: value,
    }))
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    setSubmitted(true)
    setFormData({ name: '', email: '', company: '', message: '' })
    setTimeout(() => setSubmitted(false), 3000)
  }

  return (
    <section id="contact" className="px-16 py-[120px]">
      <div ref={ref} className={`transition-all duration-700 ${visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'}`}>
        <div className="mb-16">
          <div className="text-blue-600 text-[11px] tracking-[0.25em] uppercase mb-3.5 font-semibold">
            // contacto
          </div>
          <h2 className="leading-none text-slate-900" style={{ fontSize: 'clamp(32px, 4vw, 52px)' }}>
            Hablemos de tu<br />próximo proyecto
          </h2>
        </div>

        <div className="grid grid-cols-2 gap-16 max-w-4xl">
          {/* Contact Info */}
          <div>
            <h3 className="text-[17px] font-bold mb-8 text-slate-900">Información de contacto</h3>
            <div className="space-y-6">
              {contactInfo.map(({ icon, label, value, href }) => (
                <a
                  key={label}
                  href={href}
                  className="flex items-start gap-4 group"
                >
                  <div className="w-11 h-11 border border-slate-300 group-hover:border-blue-400 rounded-lg flex items-center justify-center flex-shrink-0 transition-colors duration-200">
                    {icon}
                  </div>
                  <div>
                    <div className="text-[11px] text-slate-500 tracking-[0.1em] uppercase mb-1 font-semibold">
                      {label}
                    </div>
                    <div className="text-[17px] font-bold text-slate-900 group-hover:text-blue-600 transition-colors duration-200">
                      {value}
                    </div>
                  </div>
                </a>
              ))}
            </div>
          </div>

          {/* Contact Form */}
          <form onSubmit={handleSubmit} className="space-y-4">
            <input
              type="text"
              name="name"
              placeholder="Tu nombre"
              value={formData.name}
              onChange={handleChange}
              required
              className="w-full px-4 py-3 bg-white border border-slate-300 rounded-lg focus:border-blue-500 focus:outline-none focus:ring-1 focus:ring-blue-500 transition-colors duration-200 text-slate-900 placeholder-slate-500"
            />
            <input
              type="email"
              name="email"
              placeholder="Tu email"
              value={formData.email}
              onChange={handleChange}
              required
              className="w-full px-4 py-3 bg-white border border-slate-300 rounded-lg focus:border-blue-500 focus:outline-none focus:ring-1 focus:ring-blue-500 transition-colors duration-200 text-slate-900 placeholder-slate-500"
            />
            <input
              type="text"
              name="company"
              placeholder="Tu empresa"
              value={formData.company}
              onChange={handleChange}
              className="w-full px-4 py-3 bg-white border border-slate-300 rounded-lg focus:border-blue-500 focus:outline-none focus:ring-1 focus:ring-blue-500 transition-colors duration-200 text-slate-900 placeholder-slate-500"
            />
            <textarea
              name="message"
              placeholder="Cuéntanos sobre tu proyecto"
              value={formData.message}
              onChange={handleChange}
              required
              rows="4"
              className="w-full px-4 py-3 bg-white border border-slate-300 rounded-lg focus:border-blue-500 focus:outline-none focus:ring-1 focus:ring-blue-500 transition-colors duration-200 resize-none text-slate-900 placeholder-slate-500"
            />
            <button
              type="submit"
              className="w-full px-6 py-3 bg-blue-600 text-white font-bold rounded-lg hover:bg-blue-700 transition-colors duration-200 shadow-md hover:shadow-lg"
            >
              Enviar mensaje
            </button>
            {submitted && (
              <div className="text-center text-blue-600 text-[13px] font-semibold">
                ¡Gracias! Te contactaremos pronto.
              </div>
            )}
          </form>
        </div>
      </div>
    </section>
  )
}
