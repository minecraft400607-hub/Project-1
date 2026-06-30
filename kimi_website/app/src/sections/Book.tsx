import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

export default function Book() {
  const sectionRef = useRef<HTMLElement>(null)
  const imageWrapRef = useRef<HTMLDivElement>(null)
  const imageRef = useRef<HTMLImageElement>(null)
  const eyebrowRef = useRef<HTMLSpanElement>(null)
  const dividerRef = useRef<HTMLDivElement>(null)
  const titleRef = useRef<HTMLHeadingElement>(null)
  const para1Ref = useRef<HTMLParagraphElement>(null)
  const para2Ref = useRef<HTMLParagraphElement>(null)
  const para3Ref = useRef<HTMLParagraphElement>(null)
  const ctaRef = useRef<HTMLButtonElement>(null)

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (prefersReducedMotion) {
      // Show all content immediately
      const elements = [
        eyebrowRef, dividerRef, titleRef, para1Ref, para2Ref, para3Ref, ctaRef,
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
        titleRef.current,
        para1Ref.current,
        para2Ref.current,
        para3Ref.current,
        ctaRef.current,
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

      // Book cover fade in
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

      // Parallax on book cover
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
      id="book"
      ref={sectionRef}
      className="bg-vintage-oat"
      style={{ padding: 'clamp(4rem, 8vw, 6rem) 0' }}
    >
      <div className="max-w-content mx-auto px-6 lg:px-10">
        <div className="grid grid-cols-1 md:grid-cols-[40%_60%] gap-10 lg:gap-16 items-center">
          {/* Left Column - Book Cover */}
          <div
            ref={imageWrapRef}
            className="flex justify-center md:justify-start"
            style={{ opacity: 0 }}
          >
            <div className="relative group">
              <img
                ref={imageRef}
                src="/images/book-cover.jpg"
                alt="Fine Things in Safe Hands — book cover"
                className="w-full max-w-[260px] md:max-w-[320px] rounded-sm shadow-book object-cover transition-all duration-400 group-hover:-translate-y-2 group-hover:shadow-book-hover"
                style={{ aspectRatio: '2/3' }}
                loading="lazy"
              />
              {/* Coming Soon Badge */}
              <span
                className="absolute -top-3 -right-3 bg-vintage-gold text-white font-body text-xs-custom font-normal tracking-[0.1em] uppercase px-4 py-2 rounded-sm"
              >
                Coming Soon
              </span>
            </div>
          </div>

          {/* Right Column - Book Details */}
          <div className="text-center md:text-left">
            <span
              ref={eyebrowRef}
              className="inline-block font-body text-xs-custom font-normal tracking-[0.18em] uppercase text-vintage-gold"
              style={{ opacity: 0 }}
            >
              Debut Novel
            </span>

            <div
              ref={dividerRef}
              className="w-12 h-0.5 bg-vintage-gold mx-auto md:mx-0 my-6"
              style={{ opacity: 0 }}
            />

            <h2
              ref={titleRef}
              className="font-display font-bold text-vintage-bean mb-6"
              style={{
                fontSize: 'clamp(1.75rem, 3vw, 2.5rem)',
                lineHeight: 1.2,
                letterSpacing: '-0.01em',
                opacity: 0,
              }}
            >
              Fine Things in Safe Hands
            </h2>

            <p
              ref={para1Ref}
              className="font-body text-base-custom font-normal leading-relaxed text-vintage-bean mb-4"
              style={{ opacity: 0 }}
            >
              A story that moves between continents and generations, following characters who must learn that home is not a place you leave behind, but something you carry with you.
            </p>

            <p
              ref={para2Ref}
              className="font-body text-base-custom font-normal leading-relaxed text-vintage-bean mb-4"
              style={{ opacity: 0 }}
            >
              Set against the landscapes of India and America, this is a novel about the people we become when we live between worlds — about family, reinvention, and the quiet courage of starting over.
            </p>

            <p
              ref={para3Ref}
              className="font-body text-base-custom font-normal leading-relaxed text-vintage-bean mb-8"
              style={{ opacity: 0 }}
            >
              At its heart, this is a book about belonging. About finding your place not despite your journey, but <em className="italic">because of it</em>.
            </p>

            <button
              ref={ctaRef}
              className="inline-flex items-center justify-center gap-2 px-7 py-3 bg-vintage-chestnut text-white font-body text-sm-custom font-normal tracking-[0.1em] uppercase rounded-sm hover:bg-vintage-dark transition-all duration-200 hover:-translate-y-0.5"
              style={{ opacity: 0 }}
              onClick={() => {
                // Scroll to contact section
                const contactEl = document.getElementById('contact')
                if (contactEl) contactEl.scrollIntoView({ behavior: 'smooth' })
              }}
            >
              Learn More
            </button>
          </div>
        </div>
      </div>
    </section>
  )
}
