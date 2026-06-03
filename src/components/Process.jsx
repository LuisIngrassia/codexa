import { useReveal } from '../hooks/useReveal'

const steps = [
  { num: '01', title: 'Descubrimiento', desc: 'Entendemos tu negocio, tus procesos y el problema real a resolver.' },
  { num: '02', title: 'Propuesta', desc: 'Definimos alcance, tecnología y timeline con presupuesto claro.' },
  { num: '03', title: 'Desarrollo', desc: 'Sprints cortos con entregas frecuentes. Siempre en contacto.' },
  { num: '04', title: 'Lanzamiento', desc: 'Deploy, testing, soporte y acompañamiento post entrega.' },
]

export default function Process() {
  const [ref, visible] = useReveal()

  return (
    <section id="proceso" className="px-16 py-[120px] bg-gradient-to-b from-slate-50 to-white">
      <div ref={ref} className={`transition-all duration-700 ${visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'}`}>
        <div className="mb-16">
          <div className="text-blue-600 text-[11px] tracking-[0.25em] uppercase mb-3.5 font-semibold">
            // proceso
          </div>
          <h2 className="leading-none text-slate-900" style={{ fontSize: 'clamp(32px, 4vw, 52px)' }}>
            Cómo<br />trabajamos
          </h2>
        </div>

        <div className="grid grid-cols-4 gap-0 relative">
          <div
            className="absolute top-6 left-[12.5%] right-[12.5%] h-px opacity-30"
            style={{ background: 'linear-gradient(90deg, transparent, #1e40af, #1e40af, transparent)' }}
          />
          {steps.map(({ num, title, desc }, idx) => (
            <div
              key={num}
              className="px-6 flex flex-col items-center text-center group"
              style={{ animationDelay: `${idx * 0.15}s` }}
            >
              <div className="text-[13px] w-12 h-12 rounded-full border border-blue-600 flex items-center justify-center text-blue-600 mb-6 bg-white relative z-10 font-semibold group-hover:bg-blue-50 group-hover:shadow-lg transition-all duration-300">
                {num}
              </div>
              <div className="text-base font-bold mb-2.5 text-slate-900 group-hover:text-blue-600 transition-colors duration-300">{title}</div>
              <div className="text-xs text-slate-600 leading-[1.65] font-normal group-hover:text-slate-700 transition-colors duration-300">
                {desc}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
