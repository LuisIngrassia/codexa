import { useReveal } from '../hooks/useReveal'

const services = [
  {
    name: 'Desarrollo web',
    desc: 'Sitios y apps web a medida. Rápidos, modernos y escalables desde el primer día.',
    icon: (
      <svg width="22" height="22" viewBox="0 0 22 22" fill="none" stroke="#1e40af" strokeWidth="1.5" strokeLinecap="round">
        <rect x="2" y="3" width="18" height="14" rx="2" /><path d="M7 21h8M11 17v4" />
      </svg>
    ),
  },
  {
    name: 'E-commerce',
    desc: 'Tiendas online con experiencia de compra optimizada y gestión de pedidos integrada.',
    icon: (
      <svg width="22" height="22" viewBox="0 0 22 22" fill="none" stroke="#1e40af" strokeWidth="1.5" strokeLinecap="round">
        <path d="M6 2L3 6v14a2 2 0 002 2h14a2 2 0 002-2V6l-3-4z" /><path d="M3 6h18M16 10a4 4 0 01-8 0" />
      </svg>
    ),
  },
  {
    name: 'Control de stock',
    desc: 'Sistemas de inventario y logística con reportes en tiempo real para tu operación.',
    icon: (
      <svg width="22" height="22" viewBox="0 0 22 22" fill="none" stroke="#1e40af" strokeWidth="1.5" strokeLinecap="round">
        <path d="M20 7H4a2 2 0 00-2 2v10a2 2 0 002 2h16a2 2 0 002-2V9a2 2 0 00-2-2z" />
        <path d="M16 3H8L6 7h12l-2-4zM12 12v4M9 14h6" />
      </svg>
    ),
  },
  {
    name: 'Software interno',
    desc: 'ERPs, CRMs y paneles de gestión adaptados exactamente a como trabaja tu equipo.',
    icon: (
      <svg width="22" height="22" viewBox="0 0 22 22" fill="none" stroke="#1e40af" strokeWidth="1.5" strokeLinecap="round">
        <rect x="2" y="2" width="8" height="8" rx="1" /><rect x="14" y="2" width="6" height="6" rx="1" />
        <rect x="14" y="14" width="6" height="6" rx="1" /><path d="M2 18a4 4 0 004-4H2v4zM6 14H2M2 14v4" />
      </svg>
    ),
  },
  {
    name: 'Automatizaciones',
    desc: 'Flujos automáticos que eliminan tareas manuales y conectan tus herramientas existentes.',
    icon: (
      <svg width="22" height="22" viewBox="0 0 22 22" fill="none" stroke="#1e40af" strokeWidth="1.5" strokeLinecap="round">
        <path d="M12 2v4M12 16v4M4.93 4.93l2.83 2.83M14.24 14.24l2.83 2.83M2 12h4M16 12h4M4.93 19.07l2.83-2.83M14.24 7.76l2.83-2.83" />
      </svg>
    ),
  },
  {
    name: 'Consultoría técnica',
    desc: 'Arquitectura, code review y roadmap tecnológico para equipos que quieren escalar bien.',
    icon: (
      <svg width="22" height="22" viewBox="0 0 22 22" fill="none" stroke="#1e40af" strokeWidth="1.5" strokeLinecap="round">
        <path d="M3 9l9-7 9 7v11a2 2 0 01-2 2H5a2 2 0 01-2-2z" /><polyline points="9 22 9 12 13 12 13 22" />
      </svg>
    ),
  },
]

export default function Services() {
  const [ref, visible] = useReveal()

  return (
    <section id="servicios" className="px-16 py-[120px]">
      <div ref={ref} className={`transition-all duration-700 ${visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'}`}>
        <div className="mb-16">
          <div className="text-blue-600 text-[11px] tracking-[0.25em] uppercase mb-3.5 font-semibold">
            // servicios
          </div>
          <h2 className="leading-none text-slate-900" style={{ fontSize: 'clamp(32px, 4vw, 52px)' }}>
            Lo que<br />hacemos
          </h2>
        </div>

        <div className="grid grid-cols-3 gap-px bg-slate-200 border border-slate-200 rounded-3xl overflow-hidden">
          {services.map(({ name, desc, icon }, idx) => (
            <div
              key={name}
              className="bg-white p-9 group cursor-default relative overflow-hidden hover:bg-blue-50 transition-all duration-300 hover:-translate-y-1 hover:shadow-lg"
              style={{ animationDelay: `${idx * 0.1}s` }}
            >
              <div className="absolute inset-0 bg-gradient-to-br from-blue-600/0 to-blue-600/0 group-hover:from-blue-600/5 group-hover:to-blue-600/10 transition-all duration-300" />
              <div className="absolute top-0 left-0 right-0 h-0.5 bg-blue-600 scale-x-0 group-hover:scale-x-100 transition-transform duration-300 origin-left" />
              <div className="w-11 h-11 border border-slate-300 group-hover:border-blue-400 group-hover:bg-blue-50 rounded-lg flex items-center justify-center mb-5 transition-all duration-200 relative z-10">
                {icon}
              </div>
              <div className="text-[17px] font-bold mb-2.5 text-slate-900 relative z-10">{name}</div>
              <div className="text-[13px] text-slate-600 leading-[1.65] font-normal relative z-10">
                {desc}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
