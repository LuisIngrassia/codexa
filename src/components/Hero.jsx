export default function Hero() {
  return (
    <section className="min-h-screen flex flex-col justify-center px-12 pt-[120px] pb-20 relative overflow-hidden">
      {/* Grid bg */}
      <div
        className="absolute inset-0 opacity-40"
        style={{
          backgroundImage: 'linear-gradient(#222 1px, transparent 1px), linear-gradient(90deg, #222 1px, transparent 1px)',
          backgroundSize: '48px 48px',
          maskImage: 'radial-gradient(ellipse 80% 60% at 50% 40%, black 30%, transparent 100%)',
        }}
      />
      {/* Glow */}
      <div
        className="absolute pointer-events-none"
        style={{
          width: 600, height: 600, borderRadius: '50%',
          background: 'radial-gradient(circle, #f9731615 0%, transparent 70%)',
          top: -100, right: -100,
        }}
      />

      <div className="relative z-10">
        <div
          className="inline-flex items-center gap-2 border rounded-full mb-8 w-fit"
          style={{
            fontFamily: 'var(--font-mono)', fontSize: 12, color: '#f97316',
            borderColor: '#f9731622', padding: '6px 14px',
            animation: 'fadeUp 0.6s ease both',
          }}
        >
          <span className="w-1.5 h-1.5 rounded-full bg-orange-500 animate-pulse" />
          Software Studio — Argentina
        </div>

        <h1
          className="font-extrabold leading-[0.95] tracking-[-3px] max-w-4xl"
          style={{ fontSize: 'clamp(52px, 8vw, 96px)', animation: 'fadeUp 0.6s 0.1s ease both', animationFillMode: 'both' }}
        >
          Construimos<br />
          el software que<br />
          <span className="text-orange-500">tu negocio</span><br />
          necesita.
        </h1>

        <p
          className="text-lg text-[#888] max-w-xl leading-relaxed mt-7"
          style={{ fontFamily: 'var(--font-mono)', fontWeight: 300, animation: 'fadeUp 0.6s 0.2s ease both', animationFillMode: 'both' }}
        >
          Desarrollo web, e-commerce, control de stock, software interno y automatizaciones. Del concepto al producto.
        </p>

        <div className="flex gap-4 mt-11" style={{ animation: 'fadeUp 0.6s 0.3s ease both', animationFillMode: 'both' }}>
          <button className="bg-orange-500 text-white px-7 py-3.5 rounded-[10px] text-[15px] font-semibold border-none cursor-pointer hover:opacity-85 hover:-translate-y-px transition-all">
            Ver servicios
          </button>
          <button className="bg-transparent text-white px-7 py-3.5 rounded-[10px] text-[15px] font-medium border border-[#333] cursor-pointer hover:border-[#666] hover:-translate-y-px transition-all">
            Hablemos de tu proyecto →
          </button>
        </div>

        <div
          className="flex gap-12 mt-20 pt-12 border-t border-[#222]"
          style={{ animation: 'fadeUp 0.6s 0.4s ease both', animationFillMode: 'both' }}
        >
          {[
            { num: '50+', label: 'proyectos entregados' },
            { num: '100%', label: 'código a medida' },
            { num: '48h', label: 'tiempo de respuesta' },
          ].map(({ num, label }) => (
            <div key={label}>
              <div className="text-4xl font-extrabold tracking-[-1px] text-white">{num}</div>
              <div className="text-[13px] text-[#888] mt-1" style={{ fontFamily: 'var(--font-mono)' }}>{label}</div>
            </div>
          ))}
        </div>
      </div>

      <style>{`
        @keyframes fadeUp {
          from { opacity: 0; transform: translateY(20px); }
          to { opacity: 1; transform: translateY(0); }
        }
      `}</style>
    </section>
  )
}
