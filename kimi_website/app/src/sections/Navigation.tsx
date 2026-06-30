import { useState, useEffect } from 'react'

interface NavigationProps {
  lenisRef: React.MutableRefObject<any>
}

const navLinks = [
  { label: 'Home', target: '#home' },
  { label: 'Book', target: '#book' },
  { label: 'About', target: '#about' },
  { label: 'Contact', target: '#contact' },
]

export default function Navigation({ lenisRef }: NavigationProps) {
  const [scrolled, setScrolled] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)
  const [activeSection, setActiveSection] = useState('home')

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 100)

      // Determine active section
      const sections = ['home', 'book', 'about', 'contact']
      for (const section of sections) {
        const el = document.getElementById(section)
        if (el) {
          const rect = el.getBoundingClientRect()
          if (rect.top <= 120 && rect.bottom >= 120) {
            setActiveSection(section)
            break
          }
        }
      }
    }

    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const handleNavClick = (target: string) => {
    setMobileOpen(false)
    if (lenisRef.current) {
      lenisRef.current.scrollTo(target, { offset: -68 })
    }
  }

  return (
    <>
      <nav
        className="fixed top-0 left-0 right-0 z-50 h-[68px] flex items-center"
        style={{
          background: scrolled ? 'rgba(247, 241, 231, 0.92)' : 'transparent',
          backdropFilter: scrolled ? 'blur(10px)' : 'none',
          WebkitBackdropFilter: scrolled ? 'blur(10px)' : 'none',
          borderBottom: scrolled ? '1px solid rgba(236, 226, 211, 0.6)' : '1px solid transparent',
          transition: 'all 300ms ease',
        }}
      >
        <div className="w-full max-w-content mx-auto px-6 lg:px-10 flex items-center justify-between">
          {/* Logo */}
          <button
            onClick={() => handleNavClick('#home')}
            className="font-body text-sm-custom font-light tracking-[0.22em] uppercase text-vintage-bean hover:text-vintage-gold transition-colors duration-200"
          >
            Siddharth Chitnis
          </button>

          {/* Desktop Nav Links */}
          <ul className="hidden md:flex items-center gap-10">
            {navLinks.map((link) => (
              <li key={link.target}>
                <button
                  onClick={() => handleNavClick(link.target)}
                  className="relative font-body text-xs-custom font-normal tracking-[0.12em] uppercase text-vintage-bean hover:text-vintage-gold transition-colors duration-200 pb-1"
                >
                  {link.label}
                  <span
                    className="absolute bottom-0 left-0 h-[1px] bg-vintage-gold transition-all duration-200 ease-out"
                    style={{
                      width: activeSection === link.target.slice(1) ? '100%' : '0%',
                    }}
                  />
                  <span
                    className="absolute bottom-0 left-0 h-[1px] bg-vintage-gold w-0 group-hover:w-full transition-all duration-200 ease-out"
                    style={{ display: 'none' }}
                  />
                </button>
              </li>
            ))}
          </ul>

          {/* Mobile Hamburger */}
          <button
            className="md:hidden flex flex-col justify-center gap-[5px] w-8 h-8 p-1"
            onClick={() => setMobileOpen(!mobileOpen)}
            aria-label="Toggle navigation menu"
          >
            <span
              className="block h-[1.5px] bg-vintage-bean transition-all duration-200"
              style={{
                width: '100%',
                transform: mobileOpen ? 'rotate(45deg) translate(4px, 4px)' : 'none',
              }}
            />
            <span
              className="block h-[1.5px] bg-vintage-bean transition-all duration-200"
              style={{
                width: '100%',
                opacity: mobileOpen ? 0 : 1,
              }}
            />
            <span
              className="block h-[1.5px] bg-vintage-bean transition-all duration-200"
              style={{
                width: '100%',
                transform: mobileOpen ? 'rotate(-45deg) translate(4px, -4px)' : 'none',
              }}
            />
          </button>
        </div>
      </nav>

      {/* Mobile Menu Overlay */}
      <div
        className="fixed inset-0 z-40 md:hidden flex flex-col items-center justify-center gap-8 transition-all duration-300"
        style={{
          background: 'rgba(247, 241, 231, 0.98)',
          opacity: mobileOpen ? 1 : 0,
          pointerEvents: mobileOpen ? 'auto' : 'none',
          visibility: mobileOpen ? 'visible' : 'hidden',
        }}
      >
        {navLinks.map((link) => (
          <button
            key={link.target}
            onClick={() => handleNavClick(link.target)}
            className="font-body text-lg-custom tracking-[0.08em] uppercase text-vintage-bean hover:text-vintage-gold transition-colors duration-200 border-b border-vintage-oat pb-4 w-48 text-center"
          >
            {link.label}
          </button>
        ))}
      </div>
    </>
  )
}
