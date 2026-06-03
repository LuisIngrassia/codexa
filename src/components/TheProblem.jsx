import { useReveal } from '../hooks/useReveal'

const problems = [
  {
    icon: '⚙️',
    title: 'Procesos fragmentados',
    description: 'Múltiples herramientas desconectadas. Datos dispersos. Workflows manuales que consumen tiempo crítico.',
  },
  {
    icon: '🔄',
    title: 'Escalabilidad imposible',
    description: 'Tu operación creció. Pero tu infraestructura no. Ahora todo es un cuello de botella.',
  },
  {
    icon: '📊',
    title: 'Falta de visibilidad',
    description: 'No sabes qué está pasando en tu negocio. Métricas ocultas. Decisiones basadas en intuición.',
  },
  {
    icon: '⏱️',
    title: 'Tiempo desperdiciado',
    description: 'Equipos gastando energía en tareas manuales. Automatización deficiente o inexistente.',
  },
]

export default function TheProblem() {
  const [ref, visible] = useReveal()

  return (
    <section className="px-16 py-[140px] bg-gradient-to-b from-white via-slate-50 to-white relative">
      <div ref={ref} className={`transition-all duration-700 ${visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'}`}>
        {/* Section header */}
        <div className="max-w-3xl mb-20">
          <div className="text-blue-600 text-[11px] tracking-[0.25em] uppercase mb-4 font-semibold">
            // el desafío
          </div>
          <h2
            className="text-slate-900 font-bold leading-tight mb-6"
            style={{ fontSize: 'clamp(36px, 5vw, 56px)' }}
          >
            La mayoría de empresas operan con infraestructura digital rota
          </h2>
          <p className="text-[17px] text-slate-600 leading-relaxed">
            Procesos caóticos. Herramientas que no se comunican. Equipos perdiendo tiempo en tareas que deberían estar automatizadas. Decisiones sin datos. Crecimiento limitado por la operación, no por el mercado.
          </p>
        </div>

        {/* Problem cards */}
        <div className="grid grid-cols-2 gap-6 max-w-5xl">
          {problems.map((problem, idx) => (
            <div
              key={idx}
              className="group p-8 bg-white border border-slate-200 rounded-xl hover:border-red-300 hover:bg-red-50/30 transition-all duration-300 hover:shadow-lg hover:-translate-y-1"
              style={{ animationDelay: `${idx * 0.1}s` }}
            >
              <div className="text-4xl mb-4">{problem.icon}</div>
              <h3 className="text-[18px] font-bold text-slate-900 mb-3">
                {problem.title}
              </h3>
              <p className="text-[14px] text-slate-600 leading-relaxed">
                {problem.description}
              </p>
            </div>
          ))}
        </div>

        {/* Realization */}
        <div className="mt-20 p-8 bg-gradient-to-r from-blue-50 to-slate-50 border border-blue-200 rounded-xl max-w-3xl">
          <p className="text-[16px] text-slate-800 leading-relaxed">
            <span className="font-bold text-blue-600">La realidad:</span> Tu problema no es técnico. Es operacional. Y requiere pensar diferente: como sistema completo, no como proyecto aislado.
          </p>
        </div>
      </div>
    </section>
  )
}
