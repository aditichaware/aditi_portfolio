import React, { useState, useEffect } from 'react'

const PHRASES = [
  'an artist.',
  'an observer.',
  'a creator.',
  'a designer.',
]

export default function Hero() {
  const [phraseIndex, setPhraseIndex] = useState(0)
  const [charIndex, setCharIndex] = useState(0)
  const [isDeleting, setIsDeleting] = useState(false)
  const [isFinished, setIsFinished] = useState(() => {
    if (typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      return true
    }
    return false
  })

  useEffect(() => {
    if (typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setIsFinished(true)
      return
    }

    if (isFinished) return

    const currentPhrase = PHRASES[phraseIndex]
    let timeoutId

    if (!isDeleting) {
      if (charIndex < currentPhrase.length) {
        timeoutId = setTimeout(() => {
          setCharIndex((prev) => prev + 1)
        }, 75)
      } else {
        if (phraseIndex === PHRASES.length - 1) {
          setIsFinished(true)
          return
        }
        timeoutId = setTimeout(() => {
          setIsDeleting(true)
        }, 1200)
      }
    } else {
      if (charIndex > 0) {
        timeoutId = setTimeout(() => {
          setCharIndex((prev) => prev - 1)
        }, 45)
      } else {
        setIsDeleting(false)
        setPhraseIndex((prev) => prev + 1)
        timeoutId = setTimeout(() => {}, 220)
      }
    }

    return () => clearTimeout(timeoutId)
  }, [charIndex, isDeleting, phraseIndex, isFinished])

  const displayedText = isFinished
    ? PHRASES[PHRASES.length - 1]
    : PHRASES[phraseIndex].slice(0, charIndex)

  const handleExploreClick = (e) => {
    e.preventDefault()
    const workSection = document.getElementById('work')
    if (workSection) {
      const yOffset = 0
      const y = workSection.getBoundingClientRect().top + window.pageYOffset + yOffset
      window.scrollTo({
        top: Math.max(0, y),
        behavior: 'smooth',
      })
    }
  }

  return (
    <section
      id="hero"
      className="sticky top-0 z-10 w-full min-h-[100svh] lg:h-screen flex flex-col justify-center bg-[#111111] text-[#F2F0EC] overflow-hidden py-16 sm:py-20 lg:py-0"
    >
      {/* Subtle tech background dot grid & ambient glow */}
      <div className="absolute inset-0 bg-tech-dots pointer-events-none opacity-40" />
      <div 
        className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[300px] bg-[#168BFF]/[0.035] rounded-full blur-[100px] pointer-events-none" 
        aria-hidden="true" 
      />

      <div className="relative max-w-[1120px] mx-auto px-6 sm:px-10 lg:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          {/* Left Column: Existing Typography & CTA */}
          <div className="lg:col-span-7 flex flex-col items-start">
            {/* First Line */}
            <h1 className="block font-sans font-bold tracking-tight text-[32px] sm:text-[40px] leading-tight text-[#F2F0EC] mb-2 sm:mb-3">
              Hi, I'm Aditi.
            </h1>

            {/* Second Line: Typewriter sequence (restored to earlier size, single line) */}
            <div className="font-sans font-bold tracking-[-0.035em] text-[clamp(2.4rem,7vw,5.2rem)] leading-[1.08] mb-6 sm:mb-8 text-[#F2F0EC] whitespace-nowrap">
              <div className="inline-flex items-baseline flex-nowrap whitespace-nowrap">
                <span className="whitespace-nowrap">I'm&nbsp;</span>
                <span className="inline-grid grid-cols-1 grid-rows-1 align-baseline whitespace-nowrap">
                  {/* Invisible ghost to hold maximum width of longest phrase */}
                  <span className="col-start-1 row-start-1 opacity-0 pointer-events-none select-none invisible whitespace-nowrap" aria-hidden="true">
                    an observer.
                  </span>
                  {/* Visible animated phrase with electric blue cursor */}
                  <span className="col-start-1 row-start-1 inline-flex items-baseline whitespace-nowrap text-[#F2F0EC]">
                    <span className="whitespace-nowrap">{displayedText}</span>
                    <span
                      className="inline-block w-[3px] sm:w-[4px] md:w-[5px] h-[0.78em] bg-[#168BFF] ml-1.5 sm:ml-2 align-middle self-center animate-cursor-blink"
                      aria-hidden="true"
                    />
                  </span>
                </span>
              </div>
            </div>

            {/* Supporting Copy */}
            <p className="text-[#A9A9A9] text-base sm:text-lg md:text-[20px] font-normal leading-relaxed max-w-[510px] mb-10 sm:mb-12">
              I turn curiosity, observations and ideas into thoughtful digital experiences.
            </p>

            {/* Minimal Outlined CTA Button */}
            <a
              href="#work"
              onClick={handleExploreClick}
              className="group inline-flex items-center gap-2.5 px-6 sm:px-7 py-3 sm:py-3.5 rounded-full border border-white/20 text-[#F2F0EC] text-sm sm:text-[15px] font-medium tracking-wide transition-all duration-300 hover:border-[#168BFF] hover:text-[#168BFF] hover:bg-[#168BFF]/[0.06] hover:shadow-[0_0_24px_rgba(22,139,255,0.22)] active:scale-[0.98] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#168BFF]"
            >
              <span>Explore my work</span>
              <span className="transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5">
                ↗
              </span>
            </a>
          </div>

          {/* Right Column: Hero Portrait PNG */}
          <div className="lg:col-span-5 flex justify-center lg:justify-end items-center pt-8 sm:pt-10 lg:pt-0">
            <div className="w-full max-w-[260px] sm:max-w-[310px] md:max-w-[350px] lg:max-w-[380px] xl:max-w-[400px] flex justify-center lg:justify-end">
              <img
                src="/images/hero/hero%20image.png"
                alt="Aditi portrait composition"
                width={1156}
                height={1089}
                className="w-full h-auto object-contain select-none pointer-events-none"
                draggable={false}
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
