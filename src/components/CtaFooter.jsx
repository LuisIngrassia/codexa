import { useReveal } from '../hooks/useReveal'

export function CTA() {
  const [ref, visible] = useReveal()
  return (
    <div
      id="contacto"
      ref={ref}
      className={`mx-12 mb-[120px] bg-[#1a1a1a] border border-[#222] rounded-2xl px-16 py-[72px] flex items-center justify-between gap-10 relative overflow-hidden transition-all duration-700 ${visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'}`}
    >
      <div className="absolute right-[-80px] top-[-80px] w-[300px] h-[300px] rounded-full pointer-events-none"
        style={{ background: 'radial-gradient(circle, #f9731618 0%, transparent 70%)' }} />
      <div className="relative z-10">
        <h2 className="font-extrabold tracking-[-1.5px] leading-[1.1] max-w-lg" style={{ fontSize: 'clamp(28px, 3vw, 44px)' }}>
          ¿Tenés un proyecto<br />en mente<span className="text-orange-500">?</span>
        </h2>
        <p className="text-sm text-[#888] mt-3" style={{ fontFamily: 'var(--font-mono)', fontWeight: 300 }}>
          Contanos de qué se trata y te respondemos en menos de 48 horas.
        </p>
      </div>
      <button className="bg-orange-500 text-white px-9 py-4 rounded-[10px] text-base font-semibold border-none cursor-pointer hover:opacity-85 hover:-translate-y-px transition-all whitespace-nowrap relative z-10">
        Empezar ahora →
      </button>
    </div>
  )
}

export function Footer() {
  return (
    <footer className="px-12 py-10 border-t border-[#222] flex items-center justify-between">
      <span className="text-xs text-[#888]" style={{ fontFamily: 'var(--font-mono)' }}>
        © 2025 Codexa Software Studio
      </span>
      <div className="flex gap-7">
        {['LinkedIn', 'GitHub', 'hola@codexa.dev'].map(link => (
          <a key={link} href="#" className="text-xs text-[#888] no-underline hover:text-white transition-colors" style={{ fontFamily: 'var(--font-mono)' }}>
            {link}
          </a>
        ))}
      </div>
    </footer>
  )
}
