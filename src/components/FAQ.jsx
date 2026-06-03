import { useState } from 'react'
import { useReveal } from '../hooks/useReveal'

const faqs = [
  {
    question: '¿Cuál es el tiempo de entrega para un proyecto?',
    answer: 'El tiempo varía según la complejidad. Proyectos pequeños toman 2-4 semanas, medianos 4-8 semanas, y proyectos complejos se discuten case-by-case. Siempre respetamos los plazos acordados.',
  },
  {
    question: '¿Ofrecen mantenimiento después del desarrollo?',
    answer: 'Sí, ofrecemos planes de mantenimiento y soporte técnico post-lanzamiento. Incluyen actualizaciones, correcciones de bugs, y mejoras menores según tus necesidades.',
  },
  {
    question: '¿Qué tecnologías utilizan?',
    answer: 'Usamos tecnologías modernas como React, Node.js, PostgreSQL, MongoDB, y más. Elegimos las herramientas según las necesidades específicas de cada proyecto.',
  },
  {
    question: '¿Puedo ver ejemplos de trabajos anteriores?',
    answer: 'Claro. Contamos con un portafolio de proyectos completados. Contactanos para que veamos qué referencias podemos compartir según tu industria.',
  },
  {
    question: '¿Cómo es el proceso de desarrollo?',
    answer: 'Comenzamos con una consulta para entender tus necesidades. Luego diseñamos, desarrollamos en iteraciones, y hacemos testing continuo. Tendrás acceso constante al progreso.',
  },
  {
    question: '¿Qué pasa si necesito cambios durante el proyecto?',
    answer: 'Los cambios son normales. Manejamos ajustes mediante sprints y te comunicamos el impacto en plazos y costos. Somos flexibles y adaptables.',
  },
]

function FAQItem({ question, answer, isOpen, onToggle }) {
  return (
    <div
      onClick={onToggle}
      className="border border-slate-200 rounded-lg p-6 cursor-pointer hover:border-blue-300 hover:bg-blue-50 transition-all duration-200 group"
    >
      <div className="flex items-center justify-between">
        <h3 className="text-[17px] font-bold text-slate-900 group-hover:text-blue-600 transition-colors duration-200">
          {question}
        </h3>
        <div className={`w-5 h-5 flex items-center justify-center transition-transform duration-300 ${isOpen ? 'rotate-180' : ''}`}>
          <svg width="20" height="20" viewBox="0 0 20 20" fill="none" stroke="#1e40af" strokeWidth="2">
            <path d="M7 8l3 3 3-3" />
          </svg>
        </div>
      </div>
      {isOpen && (
        <p className="text-[13px] text-slate-600 leading-[1.65] mt-4 pt-4 border-t border-slate-200 font-normal">
          {answer}
        </p>
      )}
    </div>
  )
}

export default function FAQ() {
  const [ref, visible] = useReveal()
  const [openIndex, setOpenIndex] = useState(null)

  return (
    <section id="faq" className="px-16 py-[120px]">
      <div ref={ref} className={`transition-all duration-700 ${visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'}`}>
        <div className="mb-16">
          <div className="text-blue-600 text-[11px] tracking-[0.25em] uppercase mb-3.5 font-semibold">
            // preguntas frecuentes
          </div>
          <h2 className="leading-none text-slate-900" style={{ fontSize: 'clamp(32px, 4vw, 52px)' }}>
            Dudas comunes<br />respondidas
          </h2>
        </div>

        <div className="space-y-3 max-w-3xl">
          {faqs.map((faq, index) => (
            <FAQItem
              key={index}
              question={faq.question}
              answer={faq.answer}
              isOpen={openIndex === index}
              onToggle={() => setOpenIndex(openIndex === index ? null : index)}
            />
          ))}
        </div>
      </div>
    </section>
  )
}
