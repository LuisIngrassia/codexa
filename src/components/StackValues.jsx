import { useReveal } from '../hooks/useReveal'

export default function StackValues() {
  const [ref, visible] = useReveal()

  return (
    <section className="px-16 py-[140px] bg-white relative">
      <div ref={ref} className={`transition-all duration-700 ${visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'}`}>
        {/* Header */}
        <div className="max-w-3xl mb-20">
          <div className="text-blue-600 text-[11px] tracking-[0.25em] uppercase mb-4 font-semibold">
            // transparencia radical
          </div>
          <h2
            className="text-slate-900 font-bold leading-tight"
            style={{ fontSize: 'clamp(36px, 5vw, 56px)' }}
          >
            Cómo operamos y qué creemos
          </h2>
        </div>

        {/* Two column layout */}
        <div className="grid grid-cols-2 gap-12 max-w-5xl">
          {/* Stack column */}
          <div>
            <h3 className="text-[20px] font-bold text-slate-900 mb-8">Nuestro stack técnico</h3>

            <div className="space-y-6">
              {[
                {
                  category: 'Frontend',
                  items: ['React / Next.js', 'Typescript', 'Tailwind CSS', 'Modern tooling'],
                },
                {
                  category: 'Backend',
                  items: ['Node.js / Python', 'Serverless architecture', 'SQL / NoSQL', 'Event-driven systems'],
                },
                {
                  category: 'Infrastructure',
                  items: ['AWS / Cloud platforms', 'Docker / Kubernetes', 'CI/CD pipelines', 'Monitoring & observability'],
                },
                {
                  category: 'AI & Automation',
                  items: ['LLMs & embeddings', 'ML pipelines', 'Workflow engines', 'Data orchestration'],
                },
              ].map((section, idx) => (
                <div key={idx}>
                  <h4 className="text-[13px] font-bold uppercase tracking-[0.1em] text-blue-600 mb-3">
                    {section.category}
                  </h4>
                  <ul className="space-y-2">
                    {section.items.map((item, iidx) => (
                      <li key={iidx} className="flex items-center gap-2 text-[14px] text-slate-700">
                        <span className="w-1.5 h-1.5 rounded-full bg-blue-600" />
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>

          {/* Values column */}
          <div>
            <h3 className="text-[20px] font-bold text-slate-900 mb-8">Lo que NO hacemos</h3>

            <div className="space-y-6">
              {[
                {
                  title: 'Templates genéricos',
                  desc: 'Cada sistema es único. No reutilizamos código ajeno.',
                },
                {
                  title: 'Bloatware',
                  desc: 'No agregamos features que no resuelven problemas reales.',
                },
                {
                  title: 'Fake innovation',
                  desc: 'No vendemos buzzwords. Solo sistemas que funcionan.',
                },
                {
                  title: 'Proyectos sin validación',
                  desc: 'Iteramos con datos reales, no asunciones.',
                },
                {
                  title: 'Arquitectura unmaintainable',
                  desc: 'Documentamos, testamos, diseñamos para el futuro.',
                },
                {
                  title: 'Promesas vacías',
                  desc: 'Somos directos sobre qué es posible y cuándo.',
                },
              ].map((item, idx) => (
                <div key={idx} className="p-4 bg-red-50/50 border border-red-200 rounded-lg">
                  <h4 className="text-[14px] font-bold text-red-700 mb-1">
                    ❌ {item.title}
                  </h4>
                  <p className="text-[13px] text-slate-700">
                    {item.desc}
                  </p>
                </div>
              ))}
            </div>

            {/* Core values */}
            <div className="mt-8 pt-8 border-t border-slate-200">
              <h4 className="text-[13px] font-bold uppercase tracking-[0.1em] text-blue-600 mb-4">
                Nuestros principios
              </h4>
              <ul className="space-y-3">
                {[
                  'Sistemas > features',
                  'Datos > intuición',
                  'Transparencia > promesas',
                  'Escalabilidad > velocidad cortoplacista',
                  'Mantenibilidad > atajos',
                  'Impacto > complejidad',
                ].map((principle, idx) => (
                  <li key={idx} className="flex items-center gap-2 text-[14px] font-medium text-slate-700">
                    <span className="w-1.5 h-1.5 rounded-full bg-blue-600" />
                    {principle}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        {/* Process timeline */}
        <div className="mt-20 pt-20 border-t border-slate-200">
          <h3 className="text-[20px] font-bold text-slate-900 mb-10">Flujo operacional</h3>

          <div className="grid grid-cols-5 gap-4 max-w-5xl">
            {[
              { step: 'Discovery', desc: 'Entender el sistema' },
              { step: 'Architecture', desc: 'Diseñar la solución' },
              { step: 'Build', desc: 'Código en producción' },
              { step: 'Validate', desc: 'Datos reales' },
              { step: 'Iterate', desc: 'Mejorar continuamente' },
            ].map((item, idx) => (
              <div key={idx} className="relative">
                <div className="text-center p-6 bg-blue-50 border border-blue-200 rounded-lg">
                  <div className="text-[20px] font-bold text-blue-600 mb-2">{idx + 1}</div>
                  <h4 className="text-[14px] font-bold text-slate-900 mb-2">{item.step}</h4>
                  <p className="text-[12px] text-slate-600">{item.desc}</p>
                </div>

                {/* Connector */}
                {idx < 4 && (
                  <div className="absolute top-1/2 -right-2 w-4 h-0.5 bg-gradient-to-r from-blue-600 to-transparent" />
                )}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
