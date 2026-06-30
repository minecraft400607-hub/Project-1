import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

export default function About() {
  const sectionRef = useRef<HTMLElement>(null)
  const imageWrapRef = useRef<HTMLDivElement>(null)
  const imageRef = useRef<HTMLImageElement>(null)
  const eyebrowRef = useRef<HTMLSpanElement>(null)
  const dividerRef = useRef<HTMLDivElement>(null)
  const headingRef = useRef<HTMLHeadingElement>(null)
  const para1Ref = useRef<HTMLParagraphElement>(null)
  const para2Ref = useRef<HTMLParagraphElement>(null)
  const para3Ref = useRef<HTMLParagraphElement>(null)
  const flourishRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (prefersReducedMotion) {
      const elements = [
        eyebrowRef, dividerRef, headingRef, para1Ref, para2Ref, para3Ref, flourishRef,
      ]
      elements.forEach((ref) => {
        if (ref.current) {
          ref.current.style.opacity = '1'
          ref.current.style.transform = 'translateY(0)'
        }
      })
      if (imageWrapRef.current) {
        imageWrapRef.current.style.opacity = '1'
        imageWrapRef.current.style.transform = 'translateY(0)'
      }
      return
    }

    const ctx = gsap.context(() => {
      // Fade-up animation for text elements
      const textElements = [
        eyebrowRef.current,
        dividerRef.current,
        headingRef.current,
        para1Ref.current,
        para2Ref.current,
        para3Ref.current,
        flourishRef.current,
      ]

      gsap.fromTo(
        textElements,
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

      // Portrait fade in
      gsap.fromTo(
        imageWrapRef.current,
        { opacity: 0, y: 40 },
        {
          opacity: 1,
          y: 0,
          duration: 0.8,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 80%',
            toggleActions: 'play none none none',
          },
        }
      )

      // Parallax on portrait
      if (imageRef.current) {
        gsap.to(imageRef.current, {
          yPercent: -10,
          ease: 'none',
          scrollTrigger: {
            trigger: imageWrapRef.current,
            start: 'top bottom',
            end: 'bottom top',
            scrub: true,
          },
        })
      }
    }, sectionRef)

    return () => ctx.revert()
  }, [])

  return (
    <section
      id="about"
      ref={sectionRef}
      className="bg-vintage-paper"
      style={{ padding: 'clamp(4rem, 8vw, 6rem) 0' }}
    >
      <div className="max-w-content mx-auto px-6 lg:px-10">
        <div className="grid grid-cols-1 md:grid-cols-[45%_55%] gap-10 lg:gap-16 items-start">
          {/* Left Column - Portrait */}
          <div
            ref={imageWrapRef}
            className="flex justify-center md:justify-start"
            style={{ opacity: 0 }}
          >
            <div className="overflow-hidden rounded-md" style={{ position: 'relative' }}>
              <img
                ref={imageRef}
                src="/images/author-portrait-2.jpg"
                alt="Siddharth Chitnis, author portrait"
                className="w-full max-w-[300px] md:max-w-[400px] object-cover shadow-portrait-2"
                style={{ aspectRatio: '3/4' }}
                loading="lazy"
              />
            </div>
          </div>

          {/* Right Column - Bio */}
          <div className="text-center md:text-left">
            <span
              ref={eyebrowRef}
              className="inline-block font-body text-xs-custom font-normal tracking-[0.18em] uppercase text-vintage-gold"
              style={{ opacity: 0 }}
            >
              About the Author
            </span>

            <div
              ref={dividerRef}
              className="w-12 h-0.5 bg-vintage-gold mx-auto md:mx-0 my-6"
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
              Siddharth Chitnis
            </h2>

            <p
              ref={para1Ref}
              className="font-body text-base-custom font-normal leading-relaxed text-vintage-bean mb-4"
              style={{ opacity: 0 }}
            >
              Siddharth Chitnis spent the first twenty-seven years of his life in India and the next twenty-three in the United States. Over time, he came to see that people can be shaped by more than one place without belonging any less to either.
            </p>

            <p
              ref={para2Ref}
              className="font-body text-base-custom font-normal leading-relaxed text-vintage-bean mb-4"
              style={{ opacity: 0 }}
            >
              His novels are drawn to characters who live at the intersection of cultures, generations, expectations, and ambitions. They are stories about belonging, reinvention, family, and the occasionally messy business of being human.
            </p>

            <p
              ref={para3Ref}
              className="font-body text-base-custom font-normal leading-relaxed text-vintage-bean mb-8"
              style={{ opacity: 0 }}
            >
              Siddharth lives in Texas with his wife and son. He works in technology, writes fiction, and is generally suspicious of simple answers to complicated questions.
            </p>

            {/* Decorative flourish */}
            <div
              ref={flourishRef}
              className="flex items-center gap-3 justify-center md:justify-start"
              style={{ opacity: 0 }}
            >
              <div className="w-[60px] h-[1px] bg-vintage-gold" />
              <svg
                width="16"
                height="16"
                viewBox="0 0 24 24"
                fill="none"
                stroke="#B9965A"
                strokeWidth="1.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="M3 21c3 0 7-1 7-8V5c0-1.25-.756-2.017-2-2H4c-1.25 0-2 .75-2 1.972V11c0 1.25.75 2 2 2 1 0 1 0 1 1v1c0 1-1 2-2 2s-1 .008-1 1.031V21M21 21c-3 0-7-1-7-8V5c0-1.25.757-2.017 2-2h4c1.25 0 2 .75 2 1.972V11c0 1.25-.75 2-2 2-1 0-1 0-1 1v1c0 1 1 2 2 2s1 .008 1 1.031V21" />
              </svg>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
