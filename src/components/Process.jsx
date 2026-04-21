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
    <section id="proceso" className="px-12 py-[120px] bg-[#111]">
      <div ref={ref} className={`transition-all duration-700 ${visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'}`}>
        <div className="mb-16">
          <div className="text-orange-500 text-[11px] tracking-[3px] uppercase mb-3.5" style={{ fontFamily: 'var(--font-mono)' }}>
            // proceso
          </div>
          <h2 className="font-extrabold tracking-[-1.5px] leading-none" style={{ fontSize: 'clamp(32px, 4vw, 52px)' }}>
            Cómo<br />trabajamos
          </h2>
        </div>

        <div className="grid grid-cols-4 gap-0 relative">
          <div
            className="absolute top-6 left-[12.5%] right-[12.5%] h-px opacity-40"
            style={{ background: 'linear-gradient(90deg, transparent, #f97316, #f97316, transparent)' }}
          />
          {steps.map(({ num, title, desc }) => (
            <div key={num} className="px-6 flex flex-col items-center text-center">
              <div
                className="w-12 h-12 rounded-full border border-orange-500 flex items-center justify-center text-orange-500 mb-6 bg-[#111] relative z-10"
                style={{ fontFamily: 'var(--font-mono)', fontSize: 14 }}
              >
                {num}
              </div>
              <div className="text-base font-bold mb-2.5 tracking-[-0.3px]">{title}</div>
              <div className="text-xs text-[#888] leading-relaxed" style={{ fontFamily: 'var(--font-mono)', fontWeight: 300 }}>
                {desc}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
