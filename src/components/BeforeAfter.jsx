import { useState } from 'react'
import { useReveal } from '../hooks/useReveal'

const transformations = [
  {
    title: 'Operación manual → Automatización inteligente',
    before: [
      'Procesos manuales consumiendo 40+ horas/semana',
      'WhatsApp, email y sheets para coordinar',
      'Errores repetitivos en entrada de datos',
      'Cero visibilidad en progreso de operación',
    ],
    after: [
      'Workflows automáticos ejecutándose 24/7',
      'Panel centralizado con información en vivo',
      'Validación automática de datos',
      'Visibilidad 100% operacional en tiempo real',
    ],
    impact: '80% reducción de trabajo manual',
  },
  {
    title: 'Herramientas dispersas → Ecosistema integrado',
    before: [
      'Multiple tools sin comunicación',
      'Datos duplicados en diferentes sistemas',
      'Información desactualizada',
      'Integraciones manuales constantes',
    ],
    after: [
      'Plataforma unificada',
      'Single source of truth',
      'Sincronización automática en vivo',
      'Cero trabajo manual de integración',
    ],
    impact: '100 horas/mes ahorradas en sincronización',
  },
  {
    title: 'Decisiones intuitivas → Decisiones basadas en datos',
    before: [
      'Reportes manuales semanales',
      'Decisiones basadas en "hunches"',
      'Métricas no confiables',
      'Análisis histórico lento',
    ],
    after: [
      'Dashboards actualizados en tiempo real',
      'Predicciones basadas en data',
      'Métricas validadas y confiables',
      'Análisis predictivo automático',
    ],
    impact: '300% mejor toma de decisiones',
  },
]

export default function BeforeAfter() {
  const [ref, visible] = useReveal()
  const [activeIndex, setActiveIndex] = useState(0)

  const active = transformations[activeIndex]

  return (
    <section className="px-16 py-[140px] bg-white relative">
      <div ref={ref} className={`transition-all duration-700 ${visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'}`}>
        {/* Header */}
        <div className="max-w-3xl mb-16">
          <div className="text-blue-600 text-[11px] tracking-[0.25em] uppercase mb-4 font-semibold">
            // transformación
          </div>
          <h2
            className="text-slate-900 font-bold leading-tight"
            style={{ fontSize: 'clamp(36px, 5vw, 56px)' }}
          >
            De caos operacional a sistemas que funcionan
          </h2>
        </div>

        {/* Main content */}
        <div className="grid grid-cols-3 gap-8 max-w-6xl">
          {/* Selector */}
          <div className="col-span-1">
            <div className="space-y-3">
              {transformations.map((trans, idx) => (
                <button
                  key={idx}
                  onClick={() => setActiveIndex(idx)}
                  className={`w-full text-left p-4 rounded-lg border transition-all duration-300 ${
                    idx === activeIndex
                      ? 'bg-blue-50 border-blue-400 shadow-md'
                      : 'border-slate-200 hover:border-slate-300 hover:bg-slate-50'
                  }`}
                >
                  <div className={`text-[13px] font-semibold ${idx === activeIndex ? 'text-blue-600' : 'text-slate-600'}`}>
                    {idx + 1}. {trans.title.split(' → ')[0]}
                  </div>
                </button>
              ))}
            </div>
          </div>

          {/* Before / After */}
          <div className="col-span-2">
            <div className="grid grid-cols-2 gap-6">
              {/* Before */}
              <div className="p-8 bg-red-50/50 border border-red-200 rounded-xl">
                <div className="text-[12px] font-bold text-red-600 uppercase tracking-[0.1em] mb-6">
                  ❌ Antes
                </div>
                <ul className="space-y-4">
                  {active.before.map((item, idx) => (
                    <li key={idx} className="flex gap-3">
                      <span className="text-red-400 font-bold flex-shrink-0 mt-1">•</span>
                      <span className="text-[14px] text-slate-700 leading-relaxed">
                        {item}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* After */}
              <div className="p-8 bg-green-50/50 border border-green-200 rounded-xl">
                <div className="text-[12px] font-bold text-green-600 uppercase tracking-[0.1em] mb-6">
                  ✓ Después
                </div>
                <ul className="space-y-4">
                  {active.after.map((item, idx) => (
                    <li key={idx} className="flex gap-3">
                      <span className="text-green-600 font-bold flex-shrink-0 mt-1">✓</span>
                      <span className="text-[14px] text-slate-700 leading-relaxed">
                        {item}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {/* Impact badge */}
            <div className="mt-6 p-4 bg-gradient-to-r from-blue-600 to-blue-500 text-white rounded-lg">
              <div className="text-[12px] font-semibold uppercase tracking-[0.1em] opacity-80 mb-1">
                Impacto
              </div>
              <div className="text-[18px] font-bold">
                {active.impact}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
