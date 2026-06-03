import { useReveal } from '../hooks/useReveal'

const placeholderSVG = (clientName) => `data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='400' height='300'%3E%3Cdefs%3E%3ClinearGradient id='grad' x1='0%25' y1='0%25' x2='100%25' y2='100%25'%3E%3Cstop offset='0%25' style='stop-color:%231e40af;stop-opacity:0.1' /%3E%3Cstop offset='100%25' style='stop-color:%233b82f6;stop-opacity:0.1' /%3E%3C/linearGradient%3E%3C/defs%3E%3Crect fill='%23f1f5f9' width='400' height='300'/%3E%3Crect fill='url(%23grad)' width='400' height='300'/%3E%3Ccircle cx='200' cy='80' r='30' fill='%231e40af' opacity='0.2'/%3E%3Ctext x='50%25' y='50%25' font-size='18' font-weight='600' text-anchor='middle' dominant-baseline='middle' fill='%230f172a' font-family='system-ui'%3E${encodeURIComponent(clientName)}%3C/text%3E%3C/svg%3E`

const clients = [
  {
    name: 'CrecivAI AI',
    url: 'crecivai.com',
    image: placeholderSVG('CrecivAI'),
  },
  {
    name: 'StaffModern Peluqueria',
    url: 'staffmodern.com.ar',
    image: placeholderSVG('StaffModern'),
  },
  {
    name: 'Neumáticos Lisandro',
    url: 'neumaticoslisandro.com.ar',
    image: placeholderSVG('Neumáticos Lisandro'),
  },
  {
    name: "Franco Cuatto´s Portfolio",
    url: 'francocuatto.com',
    image: placeholderSVG('Franco Cuatto'),
  }
]

export default function Clients() {
  const [ref, visible] = useReveal()

  return (
    <section id="clientes" className="px-16 py-[120px]">
      <div ref={ref} className={`transition-all duration-700 ${visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'}`}>
        <div className="mb-16">
          <div className="text-blue-600 text-[11px] tracking-[0.25em] uppercase mb-3.5 font-semibold">
            // clientes
          </div>
          <h2 className="leading-none text-slate-900" style={{ fontSize: 'clamp(32px, 4vw, 52px)' }}>
            Empresas que<br />confían en nosotros
          </h2>
        </div>

        <div className="grid grid-cols-3 gap-6">
          {clients.map(({ name, url, image }, idx) => (
            <a
              key={url}
              href={`https://${url}`}
              target="_blank"
              rel="noopener noreferrer"
              className="group overflow-hidden rounded-2xl bg-white border border-slate-200 hover:border-blue-300 transition-all duration-300 hover:shadow-lg hover:shadow-blue-100 hover:-translate-y-2"
              style={{ animationDelay: `${idx * 0.1}s` }}
            >
              <div className="relative h-48 overflow-hidden bg-gradient-to-br from-slate-100 to-slate-200">
                <img
                  src={image}
                  alt={name}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                  loading="lazy"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              </div>
              <div className="p-6 relative z-10">
                <h3 className="text-[17px] font-bold mb-2 text-slate-900 group-hover:text-blue-600 transition-colors duration-200">
                  {name}
                </h3>
                <p className="text-[13px] text-slate-600 group-hover:text-blue-600 transition-colors duration-200 font-medium">
                  {url}
                </p>
              </div>
            </a>
          ))}
        </div>
      </div>
    </section>
  )
}
