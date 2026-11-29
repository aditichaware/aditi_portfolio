import React from 'react'
import { useLocation } from 'react-router-dom'
import { ArrowUp } from 'lucide-react'
import ScrollReveal from './ScrollReveal.jsx'

export default function Footer({ showBackToTop }) {
  const location = useLocation()
  const isHomePage = showBackToTop ?? (location.pathname === '/' || location.pathname === '')

  const scrollToTop = () => {
    const prefersReducedMotion =
      typeof window !== 'undefined' &&
      window.matchMedia &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches

    window.scrollTo({
      top: 0,
      behavior: prefersReducedMotion ? 'auto' : 'smooth',
    })
  }

  return (
    <footer id="contact" className="relative w-full bg-[#111111] text-[#A9A9A9] pt-24 sm:pt-32 md:pt-40 pb-24 sm:pb-32 md:pb-40 border-t border-white/[0.06]">
      <ScrollReveal className="max-w-[1120px] mx-auto px-6 sm:px-10 lg:px-16 flex flex-col md:flex-row items-start md:items-center justify-between gap-12 md:gap-16">
        
        {/* Left: Introductory line + LET'S CONNECT */}
        <div className="select-none">
          <p className="text-sm sm:text-base md:text-lg text-[#A9A9A9] font-normal mb-3 sm:mb-4 tracking-normal">
            Want to create something together?
          </p>
          <h2 className="text-5xl sm:text-7xl md:text-[84px] lg:text-[94px] font-bold tracking-tight text-[#F2F0EC] leading-[0.95] uppercase">
            LET’S<br />CONNECT
          </h2>
        </div>

        {/* Right: Contact Links with Handwritten Text */}
        <div className="flex flex-col space-y-6 sm:space-y-7 md:space-y-8 md:pr-8 lg:pr-16">
          {/* Mail */}
          <a
            href="mailto:aditi.chaware@gmail.com"
            className="group flex items-center gap-4 text-[#A9A9A9] hover:text-[#F2F0EC] transition-colors"
          >
            <div className="w-7 h-7 sm:w-8 sm:h-8 flex items-center justify-center flex-shrink-0">
              <img 
                src="/images/icons/mail.png" 
                alt="Mail icon" 
                className="w-full h-full object-contain transition-transform duration-300 group-hover:scale-105" 
              />
            </div>
            <span className="font-handwriting italic text-2xl sm:text-3xl text-[#A9A9A9] group-hover:text-[#F2F0EC] transition-colors">
              Mail
            </span>
          </a>

          {/* LinkedIn */}
          <a
            href="https://www.linkedin.com/in/aditi-chaware-20a8a5336/"
            target="_blank"
            rel="noopener noreferrer"
            className="group flex items-center gap-4 text-[#A9A9A9] hover:text-[#F2F0EC] transition-colors"
          >
            <div className="w-7 h-7 sm:w-8 sm:h-8 flex items-center justify-center flex-shrink-0">
              <img 
                src="/images/icons/linkedin.png" 
                alt="LinkedIn icon" 
                className="w-full h-full object-contain transition-transform duration-300 group-hover:scale-105" 
              />
            </div>
            <span className="font-handwriting italic text-2xl sm:text-3xl text-[#A9A9A9] group-hover:text-[#F2F0EC] transition-colors">
              Linkedin
            </span>
          </a>

          {/* Behance */}
          <a
            href="https://www.behance.net/aditichaware17"
            target="_blank"
            rel="noopener noreferrer"
            className="group flex items-center gap-4 text-[#A9A9A9] hover:text-[#F2F0EC] transition-colors"
          >
            <div className="w-7 h-7 sm:w-8 sm:h-8 flex items-center justify-center flex-shrink-0">
              <img 
                src="/images/icons/behance.png" 
                alt="Behance icon" 
                className="w-full h-full object-contain transition-transform duration-300 group-hover:scale-105" 
              />
            </div>
            <span className="font-handwriting italic text-2xl sm:text-3xl text-[#A9A9A9] group-hover:text-[#F2F0EC] transition-colors">
              Behance
            </span>
          </a>
        </div>

      </ScrollReveal>

      {/* Back to Top button in Contact section */}
      {isHomePage && (
        <div className="absolute bottom-8 sm:bottom-10 md:bottom-12 left-0 right-0 pointer-events-none">
          <div className="max-w-[1120px] mx-auto px-6 sm:px-10 lg:px-16 flex justify-end">
            <button
              type="button"
              onClick={scrollToTop}
              aria-label="Back to top"
              className="group pointer-events-auto inline-flex items-center gap-2 px-3.5 sm:px-4 py-1.5 sm:py-2 rounded-full bg-[#1C1C1C] hover:bg-[#252525] active:bg-[#2e2e2e] text-[#A9A9A9] hover:text-[#F2F0EC] border border-white/10 hover:border-white/25 shadow-sm text-xs sm:text-[13px] font-medium tracking-normal transition-all duration-200 ease-out cursor-pointer hover:-translate-y-0.5 motion-reduce:hover:translate-y-0 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#168BFF]"
            >
              <span>Back to top</span>
              <ArrowUp className="w-3.5 h-3.5 sm:w-4 sm:h-4 stroke-[2] transition-transform duration-200 group-hover:-translate-y-0.5 motion-reduce:group-hover:translate-y-0" />
            </button>
          </div>
        </div>
      )}
    </footer>
  )
}
