import { useReveal } from '../hooks/useReveal'

const systems = [
  {
    name: 'Plataformas de automatización',
    desc: 'Workflows inteligentes que reemplazan tareas manuales. Sistemas que aprenden de patrones operacionales.',
    icon: '⚡',
    color: 'from-blue-600 to-cyan-600',
  },
  {
    name: 'Infraestructura de datos',
    desc: 'Dashboards en tiempo real. Visibilidad operacional completa. Decisiones basadas en inteligencia, no intuición.',
    icon: '📊',
    color: 'from-purple-600 to-blue-600',
  },
  {
    name: 'Sistemas de IA',
    desc: 'Modelos predictivos. Procesamiento inteligente. Automatización con capacidad de aprendizaje continuo.',
    icon: '🧠',
    color: 'from-blue-600 to-indigo-600',
  },
  {
    name: 'Herramientas operacionales',
    desc: 'Software interno a medida. Paneles de control. Sistemas que hablan el lenguaje de tu equipo.',
    icon: '🔧',
    color: 'from-slate-600 to-blue-600',
  },
  {
    name: 'Integraciones estratégicas',
    desc: 'Conectamos tus herramientas existentes. APIs inteligentes. Ecosistemas que funcionan como uno.',
    icon: '🔗',
    color: 'from-teal-600 to-blue-600',
  },
  {
    name: 'Plataformas escalables',
    desc: 'Arquitectura para crecer. Infraestructura que aguanta volumen. Sistemas diseñados para producción seria.',
    icon: '📈',
    color: 'from-blue-600 to-emerald-600',
  },
]

export default function SystemsWeBuild() {
  const [ref, visible] = useReveal()

  return (
    <section id="systems" className="px-16 py-[140px] bg-gradient-to-b from-blue-50 via-white to-white">
      <div ref={ref} className={`transition-all duration-700 ${visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'}`}>
        {/* Header */}
        <div className="max-w-3xl mb-20">
          <div className="text-blue-600 text-[11px] tracking-[0.25em] uppercase mb-4 font-semibold">
            // sistemas que construimos
          </div>
          <h2
            className="text-slate-900 font-bold leading-tight"
            style={{ fontSize: 'clamp(36px, 5vw, 56px)' }}
          >
            Infraestructura digital orientada a resultados
          </h2>
          <p className="text-[17px] text-slate-600 mt-6 leading-relaxed max-w-2xl">
            No pensamos en servicios genéricos. Cada sistema está diseñado para resolver un problema operacional específico.
          </p>
        </div>

        {/* Systems grid */}
        <div className="grid grid-cols-2 gap-6 max-w-5xl">
          {systems.map((system, idx) => (
            <div
              key={idx}
              className={`group relative p-8 rounded-xl border border-slate-200 bg-white hover:border-blue-400 transition-all duration-300 hover:shadow-lg hover:-translate-y-1 overflow-hidden`}
              style={{ animationDelay: `${idx * 0.08}s` }}
            >
              {/* Gradient background on hover */}
              <div className={`absolute inset-0 bg-gradient-to-br ${system.color} opacity-0 group-hover:opacity-5 transition-opacity duration-300 pointer-events-none`} />

              {/* Icon */}
              <div className="text-4xl mb-4 inline-block">{system.icon}</div>

              {/* Content */}
              <div className="relative z-10">
                <h3 className="text-[18px] font-bold text-slate-900 mb-3">
                  {system.name}
                </h3>
                <p className="text-[14px] text-slate-600 leading-relaxed">
                  {system.desc}
                </p>

                {/* Accent line */}
                <div className={`mt-6 h-1 w-0 group-hover:w-12 bg-gradient-to-r ${system.color} transition-all duration-300 rounded-full`} />
              </div>
            </div>
          ))}
        </div>

        {/* Bottom statement */}
        <div className="mt-20 p-10 bg-gradient-to-r from-slate-900 to-slate-800 text-white rounded-xl max-w-3xl">
          <p className="text-[16px] leading-relaxed">
            <span className="font-bold">Cada sistema es único.</span> No vendemos plantillas. Diseñamos desde cero para tu operación específica.
          </p>
        </div>
      </div>
    </section>
  )
}
