import { useEffect, useRef, useState } from 'react'
import { useReveal } from '../hooks/useReveal'

const stats = [
  { value: 50, label: 'Horas ahorro por cliente', symbol: '+' },
  { value: 99, label: 'Tasa de satisfacción', symbol: '%' },
  { value: 24, label: 'Horas de respuesta', symbol: 'h' },
  { value: 100, label: 'Código personalizado', symbol: '%' },
]

function CountUp({ end, symbol = '', duration = 2000 }) {
  const [count, setCount] = useState(0)
  const countRef = useRef(null)

  useEffect(() => {
    const element = countRef.current
    if (!element) return

    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        const startTime = Date.now()
        const animate = () => {
          const now = Date.now()
          const progress = Math.min((now - startTime) / duration, 1)
          setCount(Math.floor(progress * end))

          if (progress < 1) requestAnimationFrame(animate)
        }
        animate()
        observer.unobserve(element)
      }
    }, { threshold: 0.1 })

    observer.observe(element)
    return () => observer.disconnect()
  }, [end, duration])

  return (
    <div ref={countRef} className="text-5xl font-bold text-blue-600">
      {count}{symbol}
    </div>
  )
}

export default function AnimatedStats() {
  const [ref, visible] = useReveal()

  return (
    <section className="px-16 py-[120px] bg-gradient-to-r from-blue-50 to-slate-50">
      <div ref={ref} className={`transition-all duration-700 ${visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'}`}>
        <div className="mb-20 text-center">
          <div className="text-blue-600 text-[11px] tracking-[0.25em] uppercase mb-3.5 font-semibold">
            // resultados
          </div>
          <h2 className="leading-none text-slate-900 text-center" style={{ fontSize: 'clamp(32px, 4vw, 52px)' }}>
            Números que hablan<br />por nosotros
          </h2>
        </div>

        <div className="grid grid-cols-4 gap-8 max-w-6xl mx-auto">
          {stats.map((stat, idx) => (
            <div
              key={idx}
              className="bg-white rounded-2xl p-8 border border-slate-200 hover:border-blue-300 transition-all duration-300 hover:shadow-lg hover:-translate-y-1 text-center group"
              style={{ animationDelay: `${idx * 0.15}s` }}
            >
              <div className="mb-6 relative inline-block">
                <div
                  className="absolute inset-0 bg-blue-600/10 rounded-xl blur-lg opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                  style={{ padding: '12px' }}
                />
                <CountUp end={stat.value} symbol={stat.symbol} />
              </div>
              <div className="text-slate-600 font-medium text-sm leading-relaxed">
                {stat.label}
              </div>

              {/* Animated line under text */}
              <div className="mt-6 h-1 bg-slate-200 rounded-full overflow-hidden">
                <div
                  className="h-full bg-gradient-to-r from-blue-600 to-blue-400 w-0 group-hover:w-full transition-all duration-500"
                />
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
