import React from 'react'
import { Link } from 'react-router-dom'
import ScrollReveal from './ScrollReveal.jsx'

export default function WhoIsAditiSection() {
  return (
    <section id="about" className="relative w-full bg-[#111111] text-[#F2F0EC] py-24 sm:py-32 md:py-36 border-b border-white/[0.06] overflow-hidden scroll-mt-6 sm:scroll-mt-8">
      {/* Background dot texture */}
      <div className="absolute inset-0 bg-tech-dots pointer-events-none opacity-30" />

      <div className="relative max-w-[1120px] mx-auto px-4 sm:px-8 lg:px-12">
        {/* 1. "Who is Aditi?" First (Center aligned, 20px) */}
        <ScrollReveal className="max-w-[942px] mx-auto mb-4 sm:mb-6 text-center">
          <h2 className="text-base sm:text-[20px] font-medium text-[#A9A9A9] tracking-normal text-center">
            Who is Aditi?
          </h2>
        </ScrollReveal>

        {/* 2. Photo Collage Second (5 Columns, centered, max-w-[942px]) */}
        <ScrollReveal>
          <div className="flex items-center justify-center gap-2 sm:gap-2.5 md:gap-3 lg:gap-3.5 w-full max-w-[942px] mx-auto">
            {/* Column 1: Far-left Wing (Community / Teaching kids) */}
            <div className="w-[15%] sm:w-[15.5%] flex-shrink-0 self-center">
              <div className="relative aspect-square w-full overflow-hidden rounded-xl sm:rounded-2xl shadow-md sm:shadow-lg">
                <img
                  src="/images/hero/portfolio_image1.png"
                  alt="Community and teaching"
                  className="w-full h-full object-cover select-none pointer-events-none"
                  draggable={false}
                  loading="lazy"
                />
              </div>
            </div>

            {/* Column 2: Left Mid Stack (Childhood 2005 & Painting Moon) */}
            <div className="w-[18%] sm:w-[18.5%] flex-shrink-0 flex flex-col gap-2 sm:gap-2.5 md:gap-3 self-center">
              {/* Top: 2005 Childhood Painting */}
              <div className="relative aspect-[4/3.4] w-full overflow-hidden rounded-xl sm:rounded-2xl shadow-md sm:shadow-lg">
                <img
                  src="/images/hero/portfolio_image2.png"
                  alt="Childhood painting"
                  className="w-full h-full object-cover select-none pointer-events-none"
                  draggable={false}
                  loading="lazy"
                />
              </div>

              {/* Bottom: Moon Canvas Painting */}
              <div className="relative aspect-[4/3.7] w-full overflow-hidden rounded-xl sm:rounded-2xl shadow-md sm:shadow-lg">
                <img
                  src="/images/hero/portfolio_image3.png"
                  alt="Moon painting on canvas"
                  className="w-full h-full object-cover select-none pointer-events-none"
                  draggable={false}
                  loading="lazy"
                />
              </div>
            </div>

            {/* Column 3: Center Dominant Portrait (Aditi at the beach) */}
            <div className="w-[30%] sm:w-[31%] flex-shrink-0 self-center">
              <div className="relative aspect-[10/16] w-full overflow-hidden rounded-xl sm:rounded-2xl md:rounded-3xl shadow-xl">
                <img
                  src="/images/hero/portfolio_image4.png"
                  alt="Aditi Chaware"
                  className="w-full h-full object-cover object-center select-none pointer-events-none"
                  draggable={false}
                  loading="lazy"
                />
              </div>
            </div>

            {/* Column 4: Right Mid Stack (Dance & Library Bookshelf) */}
            <div className="w-[18%] sm:w-[18.5%] flex-shrink-0 flex flex-col gap-2 sm:gap-2.5 md:gap-3 self-center">
              {/* Top: Traditional Dance */}
              <div className="relative aspect-[4/3.4] w-full overflow-hidden rounded-xl sm:rounded-2xl shadow-md sm:shadow-lg">
                <img
                  src="/images/hero/portfolio_image5.png"
                  alt="Dance performance"
                  className="w-full h-full object-cover select-none pointer-events-none"
                  draggable={false}
                  loading="lazy"
                />
              </div>

              {/* Bottom: Library Research */}
              <div className="relative aspect-[4/3.8] w-full overflow-hidden rounded-xl sm:rounded-2xl shadow-md sm:shadow-lg">
                <img
                  src="/images/hero/portfolio_image6.png"
                  alt="Research in library"
                  className="w-full h-full object-cover select-none pointer-events-none"
                  draggable={false}
                  loading="lazy"
                />
              </div>
            </div>

            {/* Column 5: Far-right Wing (Camera photography) */}
            <div className="w-[15%] sm:w-[15.5%] flex-shrink-0 self-center">
              <div className="relative aspect-square w-full overflow-hidden rounded-xl sm:rounded-2xl shadow-md sm:shadow-lg">
                <img
                  src="/images/hero/portfolio_image7.png"
                  alt="Observing through camera"
                  className="w-full h-full object-cover select-none pointer-events-none"
                  draggable={false}
                  loading="lazy"
                />
              </div>
            </div>
          </div>
        </ScrollReveal>

        {/* 3. The Text Third (Below the collage) */}
        <div className="max-w-[942px] mx-auto mt-14 sm:mt-16 md:mt-20">
          {/* Heading: Exactly 40px */}
          <ScrollReveal className="mb-8 sm:mb-10">
            <div className="inline-block">
              <h3 className="font-editorial italic text-3xl sm:text-[40px] text-[#F2F0EC] tracking-tight leading-[1.15]">
                I've always found joy in creating.
              </h3>
              {/* Subtle organic hand-drawn underline */}
              <svg
                className="w-44 sm:w-56 md:w-64 h-3 text-[#F2F0EC]/40 mt-1.5 overflow-visible"
                viewBox="0 0 250 12"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
                aria-hidden="true"
              >
                <path
                  d="M3 8.5C48 3 130 2.5 247 7.5"
                  stroke="currentColor"
                  strokeWidth="2.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </div>
          </ScrollReveal>

          {/* Editorial Text Block */}
          <ScrollReveal className="grid grid-cols-1 md:grid-cols-12 gap-8 md:gap-12 items-start">
            {/* Paragraph 1 */}
            <div className="md:col-span-6">
              <p className="text-[16px] text-[#F2F0EC]/90 font-normal leading-[1.65]">
                Long before design became my field of study, I was drawn to{' '}
                <span className="text-[#F2F0EC] font-medium italic">
                  painting, crafts, dance, and sports
                </span>
                . These experiences shaped me, building creativity, discipline, patience, and self-expression.
              </p>
            </div>

            {/* Paragraph 2: Offset alignment */}
            <div className="md:col-span-6 md:pl-6 lg:pl-10 md:border-l md:border-white/10 flex flex-col items-start justify-between">
              <p className="text-[16px] text-[#A9A9A9] font-normal leading-[1.65] mb-6">
                I bring that same hands-on mindset to UX, combining observation, logic, and creativity to create meaningful experiences.
              </p>

              {/* Understated CTA: "View my gallery ↗" */}
              <Link
                to="/about"
                className="group inline-flex items-center gap-2 px-5 py-2.5 rounded-full border border-white/20 text-[#F2F0EC] text-sm font-medium tracking-wide transition-all duration-300 hover:border-white/40 hover:text-white hover:bg-white/[0.05] focus:outline-none focus-visible:ring-2 focus-visible:ring-white/40"
              >
                <span>View my gallery</span>
                <span className="transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5">
                  ↗
                </span>
              </Link>
            </div>
          </ScrollReveal>
        </div>
      </div>
    </section>
  )
}
