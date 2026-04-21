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
      className={`fixed top-0 left-0 right-0 z-50 flex items-center justify-between px-12 py-5 transition-all duration-300 ${
        scrolled ? 'bg-[rgba(10,10,10,0.92)] border-b border-[#222] backdrop-blur-md' : 'border-b border-transparent'
      }`}
    >
      <a href="#" className="no-underline">
        <Logo size={36} />
      </a>

      <ul className="flex gap-9 list-none">
        {['servicios', 'proceso', 'contacto'].map(item => (
          <li key={item}>
            <a
              href={`#${item}`}
              style={{ fontFamily: 'var(--font-mono)', fontSize: 13, color: '#888', textDecoration: 'none' }}
              className="hover:text-white transition-colors duration-200"
            >
              {item}
            </a>
          </li>
        ))}
      </ul>

      <button className="bg-orange-500 text-white px-5 py-2 rounded-lg text-sm font-semibold hover:opacity-85 transition-opacity cursor-pointer border-none">
        Hablemos
      </button>
    </nav>
  )
}
