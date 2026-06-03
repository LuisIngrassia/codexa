import React, { useEffect, useRef } from 'react'

const AnimatedBackground = React.memo(() => {
  return (
    <div
      style={{
        position: 'relative',
        width: '100%',
        height: '100vh',
        overflow: 'hidden',
        background: 'linear-gradient(135deg, #0f172a 0%, #1e3a8a 30%, #0f172a 100%)',
      }}
    >
      {/* Animated blobs */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-20 left-10 w-72 h-72 bg-blue-500 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-float" />
        <div className="absolute top-40 right-10 w-72 h-72 bg-cyan-400 rounded-full mix-blend-multiply filter blur-3xl opacity-15 animate-float" style={{ animationDelay: '2s' }} />
        <div className="absolute bottom-20 left-1/3 w-72 h-72 bg-blue-400 rounded-full mix-blend-multiply filter blur-3xl opacity-15 animate-float" style={{ animationDelay: '4s' }} />
      </div>

      {/* Grid overlay */}
      <div
        className="absolute inset-0 opacity-10"
        style={{
          backgroundImage: `linear-gradient(0deg, transparent 24%, rgba(59, 130, 246, 0.2) 25%, rgba(59, 130, 246, 0.2) 26%, transparent 27%, transparent 74%, rgba(59, 130, 246, 0.2) 75%, rgba(59, 130, 246, 0.2) 76%, transparent 77%, transparent),
                          linear-gradient(90deg, transparent 24%, rgba(59, 130, 246, 0.2) 25%, rgba(59, 130, 246, 0.2) 26%, transparent 27%, transparent 74%, rgba(59, 130, 246, 0.2) 75%, rgba(59, 130, 246, 0.2) 76%, transparent 77%, transparent)`,
          backgroundSize: '50px 50px',
        }}
      />

      {/* Gradient overlay */}
      <div
        style={{
          position: 'absolute',
          inset: 0,
          background: `
            linear-gradient(to right, rgba(15, 23, 42, 0.6), transparent 30%, transparent 70%, rgba(15, 23, 42, 0.6)),
            linear-gradient(to bottom, transparent 40%, rgba(15, 23, 42, 0.95))
          `,
          pointerEvents: 'none',
        }}
      />
    </div>
  )
})

const HeroContent = React.memo(() => {
  return (
    <div className="text-white px-4 max-w-6xl mx-auto w-full flex flex-col justify-between items-center py-16 md:py-20 min-h-screen">
      {/* Main content */}
      <div className="flex-1 flex items-center w-full">
        <div className="w-full">
          <div className="mb-8 inline-block">
            <span className="text-blue-300 text-sm font-mono bg-blue-500/10 px-4 py-2 rounded-full border border-blue-400/30">
              web development studio
            </span>
          </div>

          <h1
            className="text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-bold mb-8 leading-tight tracking-tight"
            style={{ fontSize: 'clamp(48px, 8vw, 100px)' }}
          >
            Hacemos<br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 via-cyan-300 to-blue-300">
              aplicaciones web
            </span>
            <br />
            que resuelven<br />
            problemas reales
          </h1>

          <p className="text-lg sm:text-xl text-gray-300 opacity-85 mb-12 max-w-2xl leading-relaxed font-light">
            Diseñamos y desarrollamos aplicaciones web modernas, rápidas y escalables. Desde startups hasta empresas consolidadas, convertimos tus ideas en productos que la gente ama usar.
          </p>

          <div className="flex pointer-events-auto flex-col sm:flex-row items-start gap-4">
            <button className="group bg-blue-600 text-white font-semibold py-4 px-8 rounded-lg transition duration-300 hover:bg-blue-700 hover:shadow-lg hover:shadow-blue-500/50 flex items-center justify-center w-full sm:w-auto">
              <span className="mr-2">Ver proyectos</span>
              <svg className="w-5 h-5 group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
              </svg>
            </button>
            <button className="border-2 border-white text-white font-semibold py-3.5 px-8 rounded-lg transition duration-300 w-full sm:w-auto hover:bg-white/10 hover:border-blue-300 hover:text-blue-300">
              Habla con nosotros
            </button>
          </div>
        </div>
      </div>

      {/* Scroll hint */}
      <div className="flex flex-col items-center gap-2 text-blue-300 animate-bounce">
        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 19v-7m0 0V5m0 7l-3-3m3 3l3-3" />
        </svg>
        <span className="text-sm font-medium">Desplázate para ver más</span>
      </div>
    </div>
  )
})

const IntroSection = React.memo(({ screenshotRef }) => {
  return (
    <section className="relative z-10 container mx-auto px-4 md:px-6 lg:px-8 mt-11 md:mt-12 pb-20">
      <div
        ref={screenshotRef}
        className="bg-white rounded-2xl overflow-hidden shadow-2xl border border-slate-100 w-full md:w-[90%] lg:w-[85%] mx-auto"
      >
        <div className="relative bg-gradient-to-br from-slate-50 to-blue-50 aspect-video flex flex-col items-center justify-center overflow-hidden p-8 md:p-16">
          {/* Code-like visual */}
          <div className="relative text-center z-10 w-full max-w-2xl">
            <div className="inline-block mb-6 px-4 py-2 bg-slate-900 rounded-lg">
              <code className="text-green-400 font-mono text-sm">const nextProject = yourIdea()</code>
            </div>
            <h2 className="text-4xl md:text-5xl font-bold text-slate-900 mb-4">
              Tu idea web hecha realidad
            </h2>
            <p className="text-lg text-slate-600 leading-relaxed max-w-xl mx-auto">
              Desde la concepción hasta el deploy en producción. Creamos experiencias web que causan impacto real, con tecnología moderna y diseño pensado en el usuario.
            </p>

            {/* Tech stack preview */}
            <div className="flex flex-wrap justify-center gap-3 mt-8">
              {['React', 'Node.js', 'TypeScript', 'Tailwind', 'PostgreSQL'].map((tech, i) => (
                <span key={i} className="px-3 py-1 bg-blue-100 text-blue-700 rounded-full text-sm font-medium">
                  {tech}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
})

export default function HeroSpline() {
  const screenshotRef = useRef(null)

  return (
    <div className="relative">
      {/* Hero section */}
      <div className="relative min-h-screen overflow-hidden">
        {/* Background */}
        <div className="absolute inset-0 z-0">
          <AnimatedBackground />
        </div>

        {/* Content overlay */}
        <div
          style={{
            position: 'relative',
            zIndex: 10,
            pointerEvents: 'auto',
          }}
        >
          <HeroContent />
        </div>
      </div>

      {/* Introduction section */}
      <div className="relative z-10">
        <div className="bg-gradient-to-b from-slate-950 via-slate-900 to-slate-900">
          <IntroSection screenshotRef={screenshotRef} />
        </div>

        {/* Transition section */}
        <div className="bg-gradient-to-b from-slate-900 to-white container mx-auto px-4 py-32 text-center">
          <div className="max-w-2xl mx-auto">
            <div className="text-blue-600 text-[11px] tracking-[0.25em] uppercase mb-4 font-semibold">
              // proyectos
            </div>
            <p className="text-slate-600 text-base opacity-90">
              Desplázate para explorar nuestros proyectos y saber cómo podemos ayudarte.
            </p>
          </div>
        </div>
      </div>
    </div>
  )
}
