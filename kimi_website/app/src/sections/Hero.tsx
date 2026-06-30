import { useEffect, useRef } from 'react'
import gsap from 'gsap'

interface HeroProps {
  lenisRef: React.MutableRefObject<any>
}

export default function Hero({ lenisRef }: HeroProps) {
  const sectionRef = useRef<HTMLElement>(null)
  const headingRef = useRef<HTMLHeadingElement>(null)
  const eyebrowRef = useRef<HTMLSpanElement>(null)
  const quoteRef = useRef<HTMLQuoteElement>(null)
  const ctaRef = useRef<HTMLButtonElement>(null)
  const portraitRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (prefersReducedMotion) return

    const ctx = gsap.context(() => {
      // Split heading into characters
      const heading = headingRef.current
      if (!heading) return

      const text = heading.textContent || ''
      heading.innerHTML = ''
      const chars: HTMLSpanElement[] = []

      text.split('').forEach((char) => {
        const span = document.createElement('span')
        span.className = 'char'
        span.textContent = char === ' ' ? '\u00A0' : char
        span.style.display = 'inline-block'
        span.style.opacity = '0'
        span.style.transform = 'translateY(60px)'
        heading.appendChild(span)
        chars.push(span)
      })

      // Timeline for hero animations
      const tl = gsap.timeline({ delay: 0.3 })

      // Eyebrow fade in
      tl.fromTo(
        eyebrowRef.current,
        { opacity: 0, y: 20 },
        { opacity: 1, y: 0, duration: 0.6, ease: 'power3.out' }
      )

      // Heading character cascade
      tl.fromTo(
        chars,
        { opacity: 0, y: 60 },
        {
          opacity: 1,
          y: 0,
          duration: 0.8,
          ease: 'power3.out',
          stagger: { each: 0.03, from: 'start' },
        },
        '-=0.3'
      )

      // Quote fade in
      tl.fromTo(
        quoteRef.current,
        { opacity: 0, y: 30 },
        { opacity: 1, y: 0, duration: 0.8, ease: 'power3.out' },
        '-=0.4'
      )

      // CTA button fade in
      tl.fromTo(
        ctaRef.current,
        { opacity: 0, y: 20 },
        { opacity: 1, y: 0, duration: 0.6, ease: 'power3.out' },
        '-=0.5'
      )

      // Portrait fade in
      tl.fromTo(
        portraitRef.current,
        { opacity: 0, y: 40 },
        { opacity: 1, y: 0, duration: 1.0, ease: 'power3.out' },
        '-=0.8'
      )
    }, sectionRef)

    return () => ctx.revert()
  }, [])

  const handleDiscoverClick = () => {
    if (lenisRef.current) {
      lenisRef.current.scrollTo('#book', { offset: -68 })
    }
  }

  return (
    <section
      id="home"
      ref={sectionRef}
      className="relative min-h-screen flex items-center overflow-hidden"
      style={{ paddingTop: '68px' }}
    >
      {/* Background Image with Overlay */}
      <div className="absolute inset-0 z-0">
        <img
          src="/images/hero-bg.jpg"
          alt=""
          className="w-full h-full object-cover object-center"
          loading="eager"
        />
        <div
          className="absolute inset-0"
          style={{ background: 'rgba(236, 226, 211, 0.55)' }}
        />
      </div>

      {/* Content */}
      <div className="relative z-10 w-full max-w-content mx-auto px-6 lg:px-10 py-24">
        <div className="grid grid-cols-1 md:grid-cols-[55%_45%] gap-10 lg:gap-16 items-center">
          {/* Left Column - Text */}
          <div className="order-2 md:order-1 text-center md:text-left">
            <span
              ref={eyebrowRef}
              className="inline-block font-body text-xs-custom font-normal tracking-[0.18em] uppercase text-vintage-gold mb-4"
              style={{ opacity: 0 }}
            >
              Debut Author
            </span>

            <h1
              ref={headingRef}
              className="font-display font-bold leading-tight text-vintage-bean mb-6"
              style={{
                fontSize: 'clamp(2.5rem, 5vw, 4rem)',
                lineHeight: 1.2,
                letterSpacing: '-0.02em',
              }}
            >
              Siddharth Chitnis
            </h1>

            <blockquote
              ref={quoteRef}
              className="font-display italic text-vintage-bean mb-6"
              style={{
                fontSize: 'clamp(1.125rem, 2vw, 1.5rem)',
                lineHeight: 1.6,
                paddingLeft: '1.5rem',
                borderLeft: '3px solid #B9965A',
                opacity: 0,
              }}
            >
              "The farther we travel, the more we learn what travels with us. My characters are usually trying to make sense of both."
            </blockquote>

            <button
              ref={ctaRef}
              onClick={handleDiscoverClick}
              className="inline-flex items-center justify-center gap-2 px-7 py-3 border-[1.5px] border-vintage-chestnut bg-transparent text-vintage-bean font-body text-sm-custom font-normal tracking-[0.1em] uppercase rounded-sm hover:bg-vintage-chestnut hover:text-white transition-all duration-200 hover:-translate-y-0.5"
              style={{ opacity: 0 }}
            >
              Discover the Book
            </button>
          </div>

          {/* Right Column - Portrait */}
          <div
            ref={portraitRef}
            className="order-1 md:order-2 flex justify-center md:justify-end"
            style={{ opacity: 0 }}
          >
            <img
              src="/images/author-portrait.jpg"
              alt="Siddharth Chitnis, author"
              className="w-full max-w-[280px] md:max-w-[420px] rounded-md shadow-portrait object-cover"
              style={{ aspectRatio: '3/4' }}
              loading="eager"
            />
          </div>
        </div>
      </div>
    </section>
  )
}
