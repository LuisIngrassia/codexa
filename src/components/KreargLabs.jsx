import { useReveal } from '../hooks/useReveal'

const experiments = [
  {
    status: 'Investigación activa',
    title: 'Multi-agent orchestration',
    description: 'Sistemas de IA que coordinan múltiples agentes para resolver problemas operacionales complejos.',
    tags: ['AI', 'Automatización', 'Orquestación'],
  },
  {
    status: 'Beta privada',
    title: 'Predictive analytics engine',
    description: 'Motor de predicción basado en patrones operacionales reales. Anticipar problemas antes de que sucudan.',
    tags: ['Data', 'ML', 'Predicción'],
  },
  {
    status: 'Prototipo avanzado',
    title: 'Autonomous workflow designer',
    description: 'IA que diseña automáticamente workflows basada en descripción natural de procesos.',
    tags: ['AI', 'NLP', 'Automatización'],
  },
  {
    status: 'Investigación',
    title: 'Real-time operational mirror',
    description: 'Gemelo digital de operaciones. Simulación en vivo de escenarios futuros basada en datos actuales.',
    tags: ['AI', 'Simulación', 'Visibilidad'],
  },
  {
    status: 'Concepto',
    title: 'Intelligent resource allocation',
    description: 'Sistema que optimiza automáticamente asignación de recursos basado en demanda y capacidad.',
    tags: ['AI', 'Optimización', 'Operaciones'],
  },
  {
    status: 'Investigación',
    title: 'Autonomous error recovery',
    description: 'Sistemas que detectan y corrigen errores operacionales sin intervención humana.',
    tags: ['AI', 'Resiliencia', 'Automatización'],
  },
]

const statusColors = {
  'Investigación activa': 'bg-blue-100 text-blue-700 border-blue-300',
  'Beta privada': 'bg-purple-100 text-purple-700 border-purple-300',
  'Prototipo avanzado': 'bg-emerald-100 text-emerald-700 border-emerald-300',
  'Investigación': 'bg-cyan-100 text-cyan-700 border-cyan-300',
  'Concepto': 'bg-amber-100 text-amber-700 border-amber-300',
}

export default function KreargLabs() {
  const [ref, visible] = useReveal()

  return (
    <section id="labs" className="px-16 py-[140px] bg-gradient-to-b from-white via-blue-50 to-white relative overflow-hidden">
      {/* Background elements */}
      <div
        className="absolute top-0 right-0 w-[600px] h-[600px] rounded-full pointer-events-none opacity-5"
        style={{ background: 'radial-gradient(circle, #1e40af 0%, transparent 70%)' }}
      />

      <div ref={ref} className={`transition-all duration-700 relative z-10 ${visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'}`}>
        {/* Header */}
        <div className="max-w-3xl mb-16">
          <div className="text-blue-600 text-[11px] tracking-[0.25em] uppercase mb-4 font-semibold">
            // laboratorio de innovación
          </div>
          <h2
            className="text-slate-900 font-bold leading-tight"
            style={{ fontSize: 'clamp(36px, 5vw, 56px)' }}
          >
            Krearg Labs: R&D división
          </h2>
          <p className="text-[17px] text-slate-600 mt-6 leading-relaxed max-w-2xl">
            Investigación activa en AI, automatización y sistemas inteligentes. Experimentamos con el futuro hoy.
          </p>
        </div>

        {/* Experiments grid */}
        <div className="grid grid-cols-2 gap-6 max-w-5xl">
          {experiments.map((exp, idx) => (
            <div
              key={idx}
              className="group p-8 bg-white border border-slate-200 rounded-xl hover:border-blue-400 transition-all duration-300 hover:shadow-lg hover:-translate-y-1 relative overflow-hidden"
              style={{ animationDelay: `${idx * 0.08}s` }}
            >
              {/* Gradient accent */}
              <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-br from-blue-600/5 to-transparent rounded-full pointer-events-none group-hover:from-blue-600/10 transition-all duration-300" />

              {/* Status badge */}
              <div className={`inline-block px-3 py-1.5 rounded-full text-[11px] font-bold uppercase tracking-[0.05em] border mb-4 ${statusColors[exp.status]}`}>
                {exp.status}
              </div>

              {/* Content */}
              <div className="relative z-10">
                <h3 className="text-[18px] font-bold text-slate-900 mb-3">
                  {exp.title}
                </h3>
                <p className="text-[14px] text-slate-600 leading-relaxed mb-6">
                  {exp.description}
                </p>

                {/* Tags */}
                <div className="flex flex-wrap gap-2">
                  {exp.tags.map((tag, tidx) => (
                    <span
                      key={tidx}
                      className="text-[11px] px-2.5 py-1 rounded-full bg-blue-50 text-blue-700 font-semibold border border-blue-200"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Philosophy */}
        <div className="mt-20 max-w-4xl p-10 bg-gradient-to-r from-slate-900 via-blue-900 to-slate-900 text-white rounded-xl border border-blue-400/20">
          <div className="text-[12px] font-bold uppercase tracking-[0.1em] text-blue-300 mb-3">
            Filosofía de Labs
          </div>
          <p className="text-[16px] leading-relaxed">
            No esperamos que la tecnología esté "lista". La construimos. Experimentamos con AI, automatización y sistemas inteligentes hoy para poder ofrecer soluciones que el mercado necesitará mañana.
          </p>
        </div>
      </div>
    </section>
  )
}
