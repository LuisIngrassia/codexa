import { useReveal } from '../hooks/useReveal'

export function CTA() {
  const [ref, visible] = useReveal()
  return (
    <div
      id="contacto"
      ref={ref}
      className={`mx-16 mb-[120px] bg-gradient-to-br from-blue-50 to-white border border-slate-300 rounded-3xl px-16 py-[72px] flex items-center justify-between gap-10 relative overflow-hidden transition-all duration-700 shadow-lg ${visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'}`}
    >
      <div
        className="absolute right-[-80px] top-[-80px] w-[360px] h-[360px] rounded-full pointer-events-none"
        style={{ background: 'radial-gradient(circle, #1e40af10 0%, transparent 70%)' }}
      />
      <div className="relative z-10 animate-slide-in-left">
        <h2 className="leading-[1.1] max-w-[480px] text-slate-900 group" style={{ fontSize: 'clamp(28px, 3vw, 44px)' }}>
          Tu operación necesita<br />diseño<span className="text-blue-600 group-hover:animate-float inline-block">.</span>
        </h2>
        <p className="text-sm text-slate-600 mt-3 font-normal">
          Diagnostiquemos tu infraestructura y diseñemos el sistema que necesitás.
        </p>
      </div>
      <button className="bg-blue-600 text-white px-9 py-4 rounded-lg text-base font-bold border-none cursor-pointer hover:bg-blue-700 hover:-translate-y-1 transition-all whitespace-nowrap relative z-10 shadow-md hover:shadow-lg animate-slide-in-right group">
        <span className="inline-block group-hover:translate-x-1 transition-transform duration-300">Iniciar auditoría →</span>
      </button>
    </div>
  )
}

export function Footer() {
  return (
    <footer className="px-16 py-10 border-t border-slate-200 flex items-center justify-between">
      <span className="text-xs text-slate-500 font-medium">
        © 2025 KREARG Software Studio
      </span>
      <div className="flex gap-7">
        {['LinkedIn', 'GitHub', 'hola@krearg.dev'].map(link => (
          <a key={link} href="#" className="text-xs text-slate-500 no-underline hover:text-blue-600 transition-colors font-medium">
            {link}
          </a>
        ))}
      </div>
    </footer>
  )
}
