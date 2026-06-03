export default function Hero() {
  return (
    <section className="min-h-screen flex flex-col justify-center px-16 pt-[120px] pb-20 relative overflow-hidden">
      {/* Tech grid background */}
      <div
        className="absolute inset-0 opacity-[0.08]"
        style={{
          backgroundImage: 'linear-gradient(#1e40af 1px, transparent 1px), linear-gradient(90deg, #1e40af 1px, transparent 1px)',
          backgroundSize: '60px 60px',
          maskImage: 'radial-gradient(ellipse 100% 60% at 50% 40%, black 20%, transparent 100%)',
        }}
      />

      {/* System nodes glow */}
      <div
        className="absolute pointer-events-none w-[900px] h-[900px] rounded-full top-[-200px] right-[-300px] animate-glow"
        style={{ background: 'radial-gradient(circle, #1e40af12 0%, transparent 60%)' }}
      />
      <div
        className="absolute pointer-events-none w-[600px] h-[600px] rounded-full bottom-[-200px] left-[-100px] animate-glow"
        style={{ background: 'radial-gradient(circle, #0ea5e912 0%, transparent 60%)', animationDelay: '1.5s' }}
      />

      <div className="relative z-10">
        {/* Status badge */}
        <div className="inline-flex items-center gap-2 border rounded-full mb-8 w-fit text-[12px] text-blue-600 border-blue-300 px-4 py-2.5 animate-fade-up bg-blue-50/80 backdrop-blur-sm">
          <span className="w-2 h-2 rounded-full bg-blue-600 animate-pulse" />
          Sistemas de infraestructura digital
        </div>

        {/* Main headline */}
        <h1
          className="leading-[0.95] tracking-tight max-w-[950px] animate-fade-up text-slate-900 [animation-delay:0.1s] font-bold"
          style={{ fontSize: 'clamp(48px, 7.5vw, 88px)' }}
        >
          Transformamos operaciones<br />
          caóticas en<br />
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-blue-500">sistemas inteligentes</span>
        </h1>

        {/* Subheading */}
        <p className="text-[18px] text-slate-600 max-w-[580px] leading-relaxed mt-8 animate-fade-up [animation-delay:0.2s] font-normal">
          No construimos websites. Diseñamos infraestructura digital que automatiza, escala y potencia operaciones complejas.
        </p>

        {/* CTA buttons */}
        <div className="flex gap-4 mt-12 animate-fade-up [animation-delay:0.3s]">
          <button className="bg-blue-600 text-white px-8 py-3.5 rounded-lg text-[15px] font-semibold border-none cursor-pointer hover:bg-blue-700 hover:-translate-y-0.5 transition-all shadow-md hover:shadow-lg">
            Explorar sistemas
          </button>
          <button className="bg-white text-slate-900 px-8 py-3.5 rounded-lg text-[15px] font-semibold border border-slate-300 cursor-pointer hover:border-blue-300 hover:shadow-md hover:-translate-y-0.5 transition-all">
            Diagnosticar infraestructura →
          </button>
        </div>

        {/* Key stats */}
        <div className="flex gap-16 mt-24 pt-12 border-t border-slate-200 animate-fade-up [animation-delay:0.4s]">
          {[
            { num: '50+', label: 'sistemas en producción' },
            { num: '80%', label: 'reducción en procesos manuales' },
            { num: '4.9/5', label: 'satisfacción operacional' },
          ].map(({ num, label }) => (
            <div key={label}>
              <div className="text-[40px] font-bold tracking-tight text-slate-900 leading-none">{num}</div>
              <div className="text-[13px] text-slate-600 mt-2 font-medium">{label}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
