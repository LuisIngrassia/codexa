import { useEffect, useState } from 'react'
import Logo from './Logo'

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40)
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 flex items-center justify-between px-16 py-5 transition-all duration-300 ${
        scrolled
          ? 'bg-white/95 border-b border-slate-200 backdrop-blur-[12px] shadow-sm'
          : 'border-b border-transparent'
      }`}
    >
      <a href="#" className="no-underline">
        <Logo size={36} />
      </a>

      <ul className="flex gap-12 list-none">
        {[
          { label: 'Enfoque', href: '#approach' },
          { label: 'Sistemas', href: '#systems' },
          { label: 'Labs', href: '#labs' },
          { label: 'Contacto', href: '#contact' },
        ].map(item => (
          <li key={item.href}>
            <a
              href={item.href}
              className="text-[14px] text-slate-600 no-underline hover:text-blue-600 transition-colors duration-200 font-medium"
            >
              {item.label}
            </a>
          </li>
        ))}
      </ul>

      <button className="bg-blue-600 text-white px-6 py-2.5 rounded-lg text-[14px] font-semibold hover:bg-blue-700 transition-all cursor-pointer border-none shadow-md hover:shadow-lg">
        Hablemos
      </button>
    </nav>
  )
}
