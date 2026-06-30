import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

export default function Contact() {
  const sectionRef = useRef<HTMLElement>(null)
  const eyebrowRef = useRef<HTMLSpanElement>(null)
  const dividerRef = useRef<HTMLDivElement>(null)
  const headingRef = useRef<HTMLHeadingElement>(null)
  const descRef = useRef<HTMLParagraphElement>(null)
  const emailRef = useRef<HTMLAnchorElement>(null)
  const noteRef = useRef<HTMLParagraphElement>(null)

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (prefersReducedMotion) {
      const elements = [eyebrowRef, dividerRef, headingRef, descRef, emailRef, noteRef]
      elements.forEach((ref) => {
        if (ref.current) {
          ref.current.style.opacity = '1'
          ref.current.style.transform = 'translateY(0)'
        }
      })
      return
    }

    const ctx = gsap.context(() => {
      const elements = [
        eyebrowRef.current,
        dividerRef.current,
        headingRef.current,
        descRef.current,
        emailRef.current,
        noteRef.current,
      ]

      gsap.fromTo(
        elements,
        { opacity: 0, y: 40 },
        {
          opacity: 1,
          y: 0,
          duration: 0.8,
          ease: 'power3.out',
          stagger: 0.12,
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 80%',
            toggleActions: 'play none none none',
          },
        }
      )
    }, sectionRef)

    return () => ctx.revert()
  }, [])

  return (
    <section
      id="contact"
      ref={sectionRef}
      className="bg-vintage-oat"
      style={{ padding: 'clamp(4rem, 8vw, 6rem) 0' }}
    >
      <div className="max-w-[600px] mx-auto px-6 lg:px-10 text-center">
        <span
          ref={eyebrowRef}
          className="inline-block font-body text-xs-custom font-normal tracking-[0.18em] uppercase text-vintage-gold"
          style={{ opacity: 0 }}
        >
          Get in Touch
        </span>

        <div
          ref={dividerRef}
          className="w-12 h-0.5 bg-vintage-gold mx-auto my-6"
          style={{ opacity: 0 }}
        />

        <h2
          ref={headingRef}
          className="font-display font-bold text-vintage-bean mb-6"
          style={{
            fontSize: 'clamp(1.75rem, 2.5vw, 2.25rem)',
            lineHeight: 1.35,
            letterSpacing: '-0.01em',
            opacity: 0,
          }}
        >
          Say Hello
        </h2>

        <p
          ref={descRef}
          className="font-body text-md-custom font-normal leading-relaxed text-vintage-bean mb-8"
          style={{ opacity: 0 }}
        >
          For inquiries, media requests, or just to share your thoughts — I would love to hear from you.
        </p>

        <a
          ref={emailRef}
          href="mailto:sid@siddharthchitnis.com"
          className="inline-block font-display font-bold text-vintage-chestnut hover:text-vintage-dark transition-colors duration-200 relative group"
          style={{
            fontSize: 'clamp(1.125rem, 2vw, 1.5rem)',
            letterSpacing: '0.02em',
            opacity: 0,
          }}
        >
          sid@siddharthchitnis.com
          <span className="absolute bottom-0 left-0 w-0 h-[1px] bg-vintage-gold group-hover:w-full transition-all duration-200" />
        </a>

        <p
          ref={noteRef}
          className="font-body text-xs-custom font-normal text-vintage-muted mt-4"
          style={{ opacity: 0 }}
        >
          Responses within 48 hours
        </p>
      </div>
    </section>
  )
}
