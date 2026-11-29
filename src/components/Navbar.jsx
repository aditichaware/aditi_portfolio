import React, { useState, useEffect } from 'react'
import { useLocation, useNavigate } from 'react-router-dom'
import {
  Home,
  Briefcase,
  UserRound,
  Mail,
  FileText,
} from 'lucide-react'

const NAV_ITEMS = [
  { id: 'home', label: 'Home', icon: Home, type: 'home' },
  { id: 'work', label: 'Work', icon: Briefcase, type: 'scroll', target: 'work' },
  { id: 'about', label: 'About', icon: UserRound, type: 'scroll', target: 'about' },
  { id: 'contact', label: 'Contact', icon: Mail, type: 'scroll', target: 'contact' },
  {
    id: 'resume',
    label: 'Resume',
    icon: FileText,
    type: 'external',
    target: 'https://drive.google.com/file/d/1RfIvlnV09x-jF51NwtemdwOD-CPzBet8/view?usp=sharing',
  },
]

export default function Navbar() {
  const location = useLocation()
  const navigate = useNavigate()
  const isHomePage = location.pathname === '/' || location.pathname === ''

  const [activeSection, setActiveSection] = useState('home')
  const [hoveredId, setHoveredId] = useState(null)

  useEffect(() => {
    if (!isHomePage) {
      if (location.pathname === '/about') {
        setActiveSection('about')
      } else if (location.pathname.startsWith('/work')) {
        setActiveSection('work')
      } else {
        setActiveSection('')
      }
      return
    }

    const handleScroll = () => {
      const scrollY = window.pageYOffset || document.documentElement.scrollTop
      const windowHeight = window.innerHeight

      const contactElem = document.getElementById('contact')
      const aboutElem = document.getElementById('about')
      const workElem = document.getElementById('work')

      // Top of page: Always highlight 'home'
      if (scrollY < 150) {
        setActiveSection('home')
        return
      }

      if (contactElem && scrollY + windowHeight >= document.documentElement.scrollHeight - 160) {
        setActiveSection('contact')
      } else if (aboutElem && aboutElem.getBoundingClientRect().top <= 260) {
        setActiveSection('about')
      } else if (workElem && workElem.getBoundingClientRect().top <= 260) {
        setActiveSection('work')
      } else {
        setActiveSection('home')
      }
    }

    handleScroll()
    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [location.pathname, isHomePage])

  const scrollToSection = (id) => {
    if (isHomePage) {
      const element = document.getElementById(id)
      if (element) {
        const yOffset = -24
        const y = element.getBoundingClientRect().top + window.pageYOffset + yOffset
        window.scrollTo({ top: Math.max(0, y), behavior: 'smooth' })
        if (window.location.hash !== `#${id}`) {
          window.history.pushState(null, '', `/#${id}`)
        }
      }
    } else {
      navigate(`/#${id}`)
    }
  }

  const handleItemClick = (item) => {
    if (item.type === 'home') {
      if (isHomePage) {
        window.scrollTo({ top: 0, behavior: 'smooth' })
      } else {
        navigate('/')
      }
    } else if (item.type === 'route') {
      navigate(item.target)
    } else if (item.type === 'scroll') {
      scrollToSection(item.target)
    } else if (item.type === 'external') {
      window.open(item.target, '_blank', 'noopener,noreferrer')
    }
  }

  return (
    <header className="sticky top-3 sm:top-5 z-50 flex justify-center items-center w-full px-3 sm:px-4 pointer-events-none transition-all duration-300">
      <nav
        aria-label="Main Navigation"
        onMouseLeave={() => setHoveredId(null)}
        className="pointer-events-auto inline-flex items-center gap-0.5 sm:gap-1 p-1 sm:p-1.5 rounded-full bg-[#141414]/90 backdrop-blur-md border border-white/10 shadow-[0_8px_32px_rgba(0,0,0,0.5)] max-w-[calc(100vw-24px)] overflow-x-auto no-scrollbar"
      >
        {NAV_ITEMS.map((item) => {
          const Icon = item.icon
          // If any item is currently hovered, only that item is highlighted.
          // Otherwise, the active section item is highlighted.
          const isHighlighted = hoveredId !== null
            ? hoveredId === item.id
            : activeSection === item.id

          return (
            <button
              key={item.id}
              onClick={() => handleItemClick(item)}
              onMouseEnter={() => setHoveredId(item.id)}
              onFocus={() => setHoveredId(item.id)}
              onBlur={() => setHoveredId(null)}
              aria-label={item.label}
              aria-current={activeSection === item.id ? 'page' : undefined}
              className={`relative inline-flex items-center justify-center rounded-full text-[13px] sm:text-sm font-medium transition-all duration-[220ms] ease-out px-3.5 sm:px-4 py-1.5 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#168BFF] cursor-pointer ${
                isHighlighted
                  ? 'bg-[#282828] text-white shadow-sm'
                  : 'text-[#A9A9A9] hover:text-[#F2F0EC]'
              }`}
            >
              {/* Icon: Smoothly reveals when item is highlighted, collapses when un-highlighted */}
              <span
                className={`inline-flex items-center justify-center overflow-hidden transition-all duration-[220ms] ease-out shrink-0 ${
                  isHighlighted
                    ? 'w-3.5 sm:w-4 opacity-100 translate-x-0 mr-1.5'
                    : 'w-0 opacity-0 -translate-x-2 mr-0'
                }`}
                aria-hidden="true"
              >
                <Icon className="w-3.5 h-3.5 stroke-[2] shrink-0 text-current" />
              </span>

              {/* Text label */}
              <span className="whitespace-nowrap tracking-normal transition-colors duration-[220ms]">
                {item.label}
              </span>
            </button>
          )
        })}
      </nav>
    </header>
  )
}
