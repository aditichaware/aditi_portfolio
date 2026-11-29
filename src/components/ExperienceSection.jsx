import React from 'react'
import ScrollReveal from './ScrollReveal.jsx'

const EXPERIENCES = [
  {
    company: 'DELOITTE',
    period: 'May – July 2026',
    role: 'UI/UX Intern',
    description:
      'Contributed to the design of an admin platform for an ongoing enterprise project. Designed user flows and high-fidelity interfaces, focusing on usability, consistency, and seamless user experiences while collaborating with cross-functional teams.',
  },
  {
    company: 'STEMIOUS',
    period: 'February – May 2025',
    role: 'UX Design Intern',
    description:
      'Collaborated with product managers, developers, and designers to design an inventory management system. Conducted usability research and translated insights into user flows, wireframes, and high-fidelity prototypes.',
  },
  {
    company: 'SEVA AROGYA FOUNDATION',
    period: 'June – July 2025',
    role: 'Student Volunteer',
    description:
      'Led activity-based learning sessions for children in English, Math, and Science, focusing on foundational concepts and engaging learning. Supported community initiatives and developed strong communication, empathy, and adaptability.',
  },
]

export default function ExperienceSection() {
  return (
    <section className="relative w-full bg-[#111111] text-[#F2F0EC] py-24 sm:py-32 md:py-36 border-b border-white/[0.06] overflow-hidden">
      {/* Background dot texture */}
      <div className="absolute inset-0 bg-tech-dots pointer-events-none opacity-30" />

      <div className="relative max-w-[1120px] mx-auto px-6 sm:px-10 lg:px-12">
        {/* Heading: Expressive Italic Serif */}
        <ScrollReveal className="mb-12 sm:mb-16">
          <h2 className="font-editorial italic text-3xl sm:text-4xl md:text-5xl lg:text-[54px] text-[#F2F0EC] tracking-tight leading-[1.15]">
            Experience
          </h2>
        </ScrollReveal>

        {/* Full-width Bordered Container with Horizontal Dividers */}
        <ScrollReveal>
          <div className="rounded-2xl sm:rounded-3xl border border-white/10 bg-[#161616]/60 backdrop-blur-sm divide-y divide-white/10 overflow-hidden shadow-[0_4px_30px_rgba(0,0,0,0.3)]">
            {EXPERIENCES.map((item, index) => (
              <div
                key={index}
                className="grid grid-cols-1 md:grid-cols-12 gap-5 md:gap-8 p-6 sm:p-8 md:p-10 transition-colors duration-300 hover:bg-white/[0.02]"
              >
                {/* Left Column: Organisation Name, Dates underneath, Role underneath dates */}
                <div className="md:col-span-5 lg:col-span-4 flex flex-col justify-start">
                  <h3 className="text-lg sm:text-xl md:text-2xl font-bold tracking-wider text-[#F2F0EC] uppercase">
                    {item.company}
                  </h3>
                  <p className="text-xs sm:text-[13px] font-mono text-[#A9A9A9] mt-2 mb-1 tracking-wide">
                    {item.period}
                  </p>
                  <p className="text-sm sm:text-base text-[#F2F0EC]/80 font-medium">
                    {item.role}
                  </p>
                </div>

                {/* Right Column: Description */}
                <div className="md:col-span-7 lg:col-span-8 flex items-center">
                  <p className="text-sm sm:text-base md:text-[17px] text-[#F2F0EC]/85 leading-relaxed font-normal">
                    {item.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </ScrollReveal>
      </div>
    </section>
  )
}
