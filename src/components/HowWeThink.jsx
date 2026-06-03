import { useReveal } from '../hooks/useReveal'

const methodology = [
  {
    number: '01',
    title: 'Detectar el cuello de botella',
    description: 'Identificamos qué está realmente frenando crecimiento, operación y escalabilidad. No asumimos. Diagnosticamos.',
    details: ['Auditoría operacional', 'Mapeo de flujos', 'Identificación de fricciones', 'Análisis de datos existentes'],
  },
  {
    number: '02',
    title: 'Diseñar la arquitectura',
    description: 'Transformamos procesos manuales en workflows inteligentes. Sistemas que escalan. Infraestructura que piensa.',
    details: ['Diseño de sistemas', 'Arquitectura técnica', 'Integración de tools', 'Automatización estratégica'],
  },
  {
    number: '03',
    title: 'Construir rápido',
    description: 'MVPs funcionales en semanas, no timeline eterno. Prototipo -> Validación -> Iteración con datos reales.',
    details: ['Desarrollo ágil', 'Sprints cortos', 'Feedback loop rápido', 'Deployment temprano'],
  },
  {
    number: '04',
    title: 'Escalar con inteligencia',
    description: 'El sistema crece contigo. Automatización. Predicción. Optimización continua basada en métricas.',
    details: ['Monitoreo en vivo', 'Optimización de datos', 'AI e inteligencia', 'Evolución del sistema'],
  },
]

export default function HowWeThink() {
  const [ref, visible] = useReveal()

  return (
    <section id="approach" className="px-16 py-[140px] bg-white relative">
      <div ref={ref} className={`transition-all duration-700 ${visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'}`}>
        {/* Header */}
        <div className="max-w-3xl mb-24">
          <div className="text-blue-600 text-[11px] tracking-[0.25em] uppercase mb-4 font-semibold">
            // nuestra aproximación
          </div>
          <h2
            className="text-slate-900 font-bold leading-tight"
            style={{ fontSize: 'clamp(36px, 5vw, 56px)' }}
          >
            Cómo pensamos los sistemas
          </h2>
        </div>

        {/* Methodology cards */}
        <div className="space-y-6 max-w-5xl">
          {methodology.map((step, idx) => (
            <div
              key={idx}
              className="group border border-slate-200 rounded-xl overflow-hidden hover:border-blue-300 transition-all duration-300 hover:shadow-lg bg-white"
              style={{ animationDelay: `${idx * 0.1}s` }}
            >
              <div className="grid grid-cols-12 gap-0">
                {/* Number side */}
                <div className="col-span-3 bg-gradient-to-br from-blue-50 to-slate-50 p-8 border-r border-slate-200 flex flex-col justify-center group-hover:from-blue-100 transition-all duration-300">
                  <div className="text-5xl font-bold text-blue-600 leading-none">{step.number}</div>
                </div>

                {/* Content side */}
                <div className="col-span-9 p-8">
                  <h3 className="text-[22px] font-bold text-slate-900 mb-2">
                    {step.title}
                  </h3>
                  <p className="text-[15px] text-slate-600 leading-relaxed mb-6">
                    {step.description}
                  </p>

                  {/* Details list */}
                  <div className="grid grid-cols-2 gap-3">
                    {step.details.map((detail, didx) => (
                      <div key={didx} className="flex items-start gap-2">
                        <div className="w-1.5 h-1.5 rounded-full bg-blue-600 mt-2 flex-shrink-0" />
                        <span className="text-[13px] text-slate-600 font-medium">
                          {detail}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              {/* Connector line */}
              {idx < methodology.length - 1 && (
                <div className="h-6 bg-gradient-to-b from-blue-600/20 to-transparent flex items-center justify-center">
                  <div className="w-1 h-1 rounded-full bg-blue-600" />
                </div>
              )}
            </div>
          ))}
        </div>

        {/* Core principle */}
        <div className="mt-16 p-10 bg-slate-900 text-white rounded-xl max-w-3xl">
          <p className="text-[16px] leading-relaxed">
            <span className="font-bold text-blue-300">Principio fundamental:</span> No pensamos en features, pensamos en sistemas. No vendemos proyectos, vendemos transformación operacional.
          </p>
        </div>
      </div>
    </section>
  )
}
