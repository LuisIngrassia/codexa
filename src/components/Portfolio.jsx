import { useScrollSequence } from '../hooks/useScrollSequence'
import { useReveal } from '../hooks/useReveal'

const placeholderSVG = (projectName) => `data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='800' height='600'%3E%3Crect fill='%23f1f5f9' width='800' height='600'/%3E%3Crect fill='%231e40af' x='0' y='0' width='800' height='600' opacity='0.05'/%3E%3Ctext x='50%25' y='50%25' font-size='28' font-weight='600' text-anchor='middle' dominant-baseline='middle' fill='%230f172a' font-family='system-ui'%3E${encodeURIComponent(projectName)}%3C/text%3E%3C/svg%3E`

const projects = [
  {
    name: 'CrecivAI',
    category: 'AI Platform',
    description: 'Plataforma de inteligencia artificial para automatización de procesos',
    image: placeholderSVG('CrecivAI - AI Platform'),
  },
  {
    name: 'StaffModern',
    category: 'Gestión',
    description: 'Sistema de gestión para peluquería moderna y conectada',
    image: placeholderSVG('StaffModern - Gestión'),
  },
  {
    name: 'Neumáticos Lisandro',
    category: 'E-commerce',
    description: 'Tienda online de neumáticos con catálogo completo y gestión de pedidos',
    image: placeholderSVG('Neumáticos Lisandro - E-commerce'),
  },
]

export default function Portfolio() {
  const [ref, visible] = useReveal()
  const { currentFrame, containerRef } = useScrollSequence(projects.length)

  const activeProject = projects[currentFrame] || projects[0]

  return (
    <section id="portfolio" className="px-16 py-[120px] relative">
      <div ref={ref} className={`transition-all duration-700 ${visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'}`}>
        <div className="mb-16">
          <div className="text-blue-600 text-[11px] tracking-[0.25em] uppercase mb-3.5 font-semibold">
            // portfolio
          </div>
          <h2 className="leading-none text-slate-900" style={{ fontSize: 'clamp(32px, 4vw, 52px)' }}>
            Proyectos que<br />hemos creado
          </h2>
          <p className="text-slate-600 mt-6 max-w-xl text-lg font-normal">
            Desplázate para ver cómo transformamos las ideas en soluciones reales
          </p>
        </div>
      </div>

      {/* Scroll Scrubber */}
      <div ref={containerRef} className="mt-20 relative">
        <div className="grid grid-cols-2 gap-12 items-stretch">
          {/* Image Sequence */}
          <div className="relative h-[500px] overflow-hidden rounded-2xl bg-slate-100">
            <div className="absolute inset-0 flex items-center justify-center bg-gradient-to-br from-slate-100 to-slate-200">
              <img
                key={currentFrame}
                src={activeProject.image}
                alt={activeProject.name}
                className="w-full h-full object-cover animate-fade-in"
                loading="lazy"
              />
            </div>

            {/* Progress indicator */}
            <div className="absolute bottom-4 right-4 bg-white/90 backdrop-blur px-4 py-2 rounded-lg text-sm font-semibold text-slate-900">
              {currentFrame + 1} / {projects.length}
            </div>
          </div>

          {/* Project Details */}
          <div className="flex flex-col justify-center">
            <div className="space-y-4">
              <div className="inline-block">
                <span className="text-blue-600 text-[11px] font-semibold tracking-[0.1em] uppercase bg-blue-50 px-3 py-1.5 rounded-full">
                  {activeProject.category}
                </span>
              </div>

              <div className="space-y-3">
                <h3 className="text-[44px] font-bold text-slate-900 leading-tight">
                  {activeProject.name}
                </h3>
                <p className="text-lg text-slate-600 leading-relaxed">
                  {activeProject.description}
                </p>
              </div>

              <button className="mt-8 bg-blue-600 text-white px-8 py-3.5 rounded-lg text-[15px] font-semibold hover:bg-blue-700 transition-all inline-block shadow-md hover:shadow-lg">
                Ver proyecto completo →
              </button>
            </div>

            {/* Progress bar */}
            <div className="mt-12 space-y-3">
              <div className="text-xs font-medium text-slate-500 uppercase tracking-[0.1em]">
                Proyectos
              </div>
              <div className="w-full h-1.5 bg-slate-200 rounded-full overflow-hidden">
                <div
                  className="h-full bg-gradient-to-r from-blue-600 to-blue-500 transition-all duration-300"
                  style={{ width: `${((currentFrame + 1) / projects.length) * 100}%` }}
                />
              </div>
            </div>

            {/* Project list */}
            <div className="mt-8 space-y-3 pt-8 border-t border-slate-200">
              {projects.map((project, idx) => (
                <div
                  key={idx}
                  className={`py-3 px-4 rounded-lg cursor-pointer transition-all duration-300 ${
                    idx === currentFrame
                      ? 'bg-blue-50 border border-blue-300'
                      : 'text-slate-600 hover:bg-slate-50'
                  }`}
                >
                  <div className="font-semibold text-slate-900">{project.name}</div>
                  <div className="text-sm text-slate-500">{project.category}</div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Scroll hint */}
        <div className="mt-16 text-center">
          <div className="inline-flex items-center gap-2 text-slate-500 text-sm font-medium">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M12 5v14M19 12l-7 7-7-7" />
            </svg>
            Desplázate para cambiar de proyecto
          </div>
        </div>
      </div>
    </section>
  )
}
