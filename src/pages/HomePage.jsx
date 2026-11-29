import React from 'react'
import Hero from '../components/Hero.jsx'
import ProjectsSection from '../components/ProjectsSection.jsx'
import OtherWorkSection from '../components/OtherWorkSection.jsx'
import WhoIsAditiSection from '../components/WhoIsAditiSection.jsx'
import ProjectCursor from '../components/ProjectCursor.jsx'

export default function HomePage() {
  return (
    <main className="relative w-full">
      <ProjectCursor />
      {/* Pinned Hero section that stays stationary as visitor scrolls */}
      <Hero />
      {/* Layered content sections that slide up and cover the Hero */}
      <div className="relative z-20">
        <ProjectsSection />
        <OtherWorkSection />
        <WhoIsAditiSection />
      </div>
    </main>
  )
}
