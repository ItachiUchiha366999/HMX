"use client"
import { useState, useEffect, useRef } from "react"
import { Plus, ArrowUp, Menu, X } from "lucide-react"
import Link from "next/link"

interface NavComponentProps {
  heroRef: React.RefObject<HTMLElement>;
  footerRef?: React.RefObject<HTMLElement>;
  lenisInstance?: any;
}

export default function Navbar({ heroRef, footerRef, lenisInstance }: NavComponentProps) {
  const [showTopNav, setShowTopNav] = useState(true)
  const [showFloatingNav, setShowFloatingNav] = useState(false)
  const [isAtFooter, setIsAtFooter] = useState(false)
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)
  const [activeSection, setActiveSection] = useState('HOME')
  const scrollTimeoutRef = useRef<NodeJS.Timeout>()

  useEffect(() => {
    const handleScroll = () => {
      if (scrollTimeoutRef.current) {
        clearTimeout(scrollTimeoutRef.current)
      }

      scrollTimeoutRef.current = setTimeout(() => {
        if (heroRef.current) {
          const heroBottom = heroRef.current.offsetTop + heroRef.current.offsetHeight
          const scrollPosition = window.scrollY
          const windowHeight = window.innerHeight

          // Show top nav only if user is within hero section
          setShowTopNav(scrollPosition < heroBottom)

          if (footerRef?.current) {
            const footerTop = footerRef.current.offsetTop
            // Show floating nav as soon as user scrolls even 1px past hero section and not at footer
            setShowFloatingNav(scrollPosition >= heroBottom && scrollPosition + windowHeight < footerTop - 150)
            // At footer
            setIsAtFooter(scrollPosition + windowHeight >= footerTop - 150)
          } else {
            // If no footer, just show floating nav after hero
            setShowFloatingNav(scrollPosition >= heroBottom)
            setIsAtFooter(false)
          }

          // Determine active section
          const descriptionEl = document.getElementById('description')
          const servicesEl = document.getElementById('services')
          const contactEl = document.getElementById('contact')
          
          if (contactEl && scrollPosition >= contactEl.offsetTop - 100) {
            setActiveSection('CONTACT')
          } else if (servicesEl && scrollPosition >= servicesEl.offsetTop - 100) {
            setActiveSection('SERVICES')
          } else if (descriptionEl && scrollPosition >= descriptionEl.offsetTop - 100) {
            setActiveSection('SERVICES') // Description section also counts as services
          } else {
            setActiveSection('HOME')
          }
        }
      }, 5)
    }

    window.addEventListener("scroll", handleScroll, { passive: true })
    handleScroll() // trigger on mount
    return () => {
      window.removeEventListener("scroll", handleScroll)
      if (scrollTimeoutRef.current) {
        clearTimeout(scrollTimeoutRef.current)
      }
    }
  }, [heroRef, footerRef])

  const scrollToTop = () => {
    if (lenisInstance) {
      lenisInstance.scrollTo(0, {
        duration: 2,
        easing: (t: number) => 1 - Math.pow(1 - t, 3),
      })
    } else {
      window.scrollTo({ top: 0, behavior: "smooth" })
    }
  }

  const scrollToSection = (id: string) => {
    const el = document.getElementById(id);
    if (el && lenisInstance) {
      lenisInstance.scrollTo(el, {
        duration: 2,
        easing: (t: number) => 1 - Math.pow(1 - t, 3),
      })
    } else if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const navItems = [
    { name: "HOME", hasDropdown: false, width: "w-16" },
    { name: "SERVICES", hasDropdown: false, width: "w-24" },
    { name: "ABOUT US", hasDropdown: false, width: "w-24" },
    { name: "CONTACT", hasDropdown: false, width: "w-20" },
  ]

  const NavigationItems = ({ isFloatingNav = false }) => (
    <div className="flex items-center space-x-8">
      {navItems.map((item) => {
        const isActive = activeSection === item.name
        return (
          <div key={item.name} className="group relative">
            <button
              className={`font-medium text-xs tracking-wider transition-all duration-300 px-3 py-2 rounded-full flex items-center space-x-2 touch-manipulation min-h-[40px] orbitron ${
                isActive 
                  ? 'text-black bg-white' 
                  : 'text-white hover:text-black hover:bg-white active:bg-white active:text-black'
              }`}
              onClick={() => {
                if (item.name === 'HOME') scrollToTop();
                if (item.name === 'SERVICES') scrollToSection('services');
                if (item.name === 'ABOUT US') window.location.href = '/about-us';
                if (item.name === 'CONTACT') scrollToSection('contact');
              }}
            >
              <span className={`${item.width} text-center inline-block`}>{item.name}</span>
              {item.hasDropdown && (
                <Plus
                  className={`${isFloatingNav ? "w-3 h-3" : "w-4 h-4"} text-cyan-400 group-hover:text-black group-hover:rotate-45 transition-all duration-300 flex-shrink-0`}
                />
              )}
            </button>
          </div>
        )
      })}
      
      {/* GET IN TOUCH button moved here */}
      <a href="mailto:connect@hanumatrix.com">
        <button className="text-white font-medium text-xs tracking-wider hover:text-black hover:bg-white transition-all duration-300 px-6 py-2 rounded-full touch-manipulation active:bg-white active:text-black border border-white hover:border-transparent orbitron">
          GET IN TOUCH
        </button>
      </a>
    </div>
  )

  return (
    <>
      {/* Top Navbar (pre-scroll) */}
      {showTopNav && (
        <nav
          className={`fixed top-0 left-0 right-0 z-[100] transition-all duration-700 ease-out`}
        >
          <div className="max-w-7xl mx-auto px-6">
            <div className="flex items-center justify-center h-20">
              {/* Centered Navigation */}
              <div className="hidden lg:flex items-center">
                <NavigationItems />
              </div>
              
              {/* Mobile Menu Button */}
              <button
                className="lg:hidden text-white hover:text-cyan-400 transition-colors duration-300 touch-manipulation active:text-cyan-400"
                onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              >
                {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
              </button>
            </div>

            {/* Mobile Menu */}
            {isMobileMenuOpen && (
              <div className="lg:hidden bg-black bg-opacity-90 border-t border-gray-800 backdrop-blur-md">
                <div className="px-4 py-6 space-y-4">
                  {navItems.map((item) => {
                    const isActive = activeSection === item.name
                    return (
                      <button
                        key={item.name}
                        className={`block w-full text-left font-medium text-sm tracking-wider transition-colors duration-300 py-3 touch-manipulation orbitron ${
                          isActive 
                            ? 'text-cyan-400' 
                            : 'text-white hover:text-cyan-400 active:text-cyan-400'
                        }`}
                        onClick={() => {
                          if (item.name === 'HOME') scrollToTop();
                          if (item.name === 'SERVICES') scrollToSection('services');
                          if (item.name === 'ABOUT US') window.location.href = '/about-us';
                          if (item.name === 'CONTACT') scrollToSection('contact');
                          setIsMobileMenuOpen(false);
                        }}
                      >
                        <span className="flex items-center justify-between">
                          <span>{item.name}</span>
                          {item.hasDropdown && <Plus className="w-4 h-4" />}
                        </span>
                      </button>
                    )
                  })}
                  <div className="pt-4 border-t border-gray-800">
                    <a href="mailto:connect@hanumatrix.com">
                      <button 
                        className="block w-full text-white font-medium text-sm tracking-wider hover:text-cyan-400 transition-colors duration-300 py-3 text-left touch-manipulation active:text-cyan-400 orbitron"
                        onClick={() => setIsMobileMenuOpen(false)}
                      >
                        GET IN TOUCH
                      </button>
                    </a>
                  </div>
                </div>
              </div>
            )}
          </div>
        </nav>
      )}

      {/* Floating Navbar (post-scroll) */}
      {false && showFloatingNav && (
        <nav
          className={`fixed z-[200] left-1/2 transform -translate-x-1/2 transition-all duration-1000 bottom-6 opacity-100 translate-y-0 scale-100 blur-0`}
          style={{
            transition: "all 1s cubic-bezier(0.16, 1, 0.3, 1)",
          }}
        >
          <div className="bg-gray-900 bg-opacity-50 backdrop-blur-lg border border-gray-700 rounded-full px-4 py-2 shadow-2xl transition-all duration-700 ease-out hover:shadow-cyan-400/20 hover:scale-105">
            <div className="flex items-center space-x-4">
              {/* Scroll to top button */}
              <button
                onClick={scrollToTop}
                className="text-white hover:text-cyan-400 transition-colors duration-300 p-2 hover:bg-gray-800 rounded-full touch-manipulation active:text-cyan-400 active:bg-gray-800 orbitron"
                aria-label="Scroll to top"
              >
                <ArrowUp className="w-5 h-5" />
              </button>

              {/* Navigation items */}
              <div className="hidden lg:flex">
                <NavigationItems isFloatingNav={true} />
              </div>

              {/* CTA Button */}
              <a href="mailto:connect@hanumatrix.com">
                <button className="bg-cyan-400 text-black font-medium text-xs tracking-wider hover:bg-white transition-all duration-300 px-4 py-2 rounded-full whitespace-nowrap touch-manipulation active:bg-white active:text-black orbitron">
                  GET IN TOUCH
                </button>
              </a>
            </div>
          </div>
        </nav>
      )}
    </>
  )
} 