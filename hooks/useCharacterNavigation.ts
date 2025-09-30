"use client"

import { useEffect, useState, useRef, useCallback } from 'react'
import { gsap } from 'gsap'
import { ScrollToPlugin } from 'gsap/ScrollToPlugin'

// Register GSAP plugin
gsap.registerPlugin(ScrollToPlugin)

interface UseCharacterNavigationProps {
  totalCharacters: number
  containerRef: React.RefObject<HTMLElement>
}

export function useCharacterNavigation({ totalCharacters, containerRef }: UseCharacterNavigationProps) {
  const [currentCharacter, setCurrentCharacter] = useState(0)
  const [isScrolling, setIsScrolling] = useState(false)
  const characterRefs = useRef<(HTMLElement | null)[]>([])
  const scrollTimeoutRef = useRef<NodeJS.Timeout>()
  const observerRef = useRef<IntersectionObserver>()

  // Initialize character refs array
  useEffect(() => {
    characterRefs.current = new Array(totalCharacters).fill(null)
  }, [totalCharacters])

  // Set character ref
  const setCharacterRef = useCallback((index: number) => (el: HTMLElement | null) => {
    characterRefs.current[index] = el
  }, [])

  // Smooth scroll to character
  const scrollToCharacter = useCallback((index: number) => {
    if (index < 0 || index >= totalCharacters || isScrolling) return

    const targetElement = characterRefs.current[index]
    if (!targetElement || !containerRef.current) return

    setIsScrolling(true)

    // Calculate scroll position
    const containerTop = containerRef.current.offsetTop
    const targetTop = targetElement.offsetTop
    const scrollPosition = targetTop - containerTop

    // Smooth scroll with GSAP
    gsap.to(window, {
      scrollTo: { y: scrollPosition, offsetY: 0 },
      duration: 1.2,
      ease: "power2.inOut",
      onComplete: () => {
        setCurrentCharacter(index)
        setIsScrolling(false)
      }
    })
  }, [totalCharacters, isScrolling, containerRef])

  // Navigate to next character
  const nextCharacter = useCallback(() => {
    const next = Math.min(currentCharacter + 1, totalCharacters - 1)
    if (next !== currentCharacter) {
      scrollToCharacter(next)
    }
  }, [currentCharacter, totalCharacters, scrollToCharacter])

  // Navigate to previous character
  const prevCharacter = useCallback(() => {
    const prev = Math.max(currentCharacter - 1, 0)
    if (prev !== currentCharacter) {
      scrollToCharacter(prev)
    }
  }, [currentCharacter, scrollToCharacter])

  // Intersection Observer for tracking current character
  useEffect(() => {
    if (!containerRef.current) return

    observerRef.current = new IntersectionObserver(
      (entries) => {
        if (isScrolling) return // Don't update during programmatic scroll

        entries.forEach((entry) => {
          if (entry.isIntersecting && entry.intersectionRatio > 0.5) {
            const index = characterRefs.current.findIndex(ref => ref === entry.target)
            if (index !== -1 && index !== currentCharacter) {
              setCurrentCharacter(index)
            }
          }
        })
      },
      {
        root: null,
        rootMargin: '-20% 0px -20% 0px',
        threshold: [0, 0.5, 1]
      }
    )

    // Observe all character elements
    characterRefs.current.forEach((ref) => {
      if (ref && observerRef.current) {
        observerRef.current.observe(ref)
      }
    })

    return () => {
      if (observerRef.current) {
        observerRef.current.disconnect()
      }
    }
  }, [currentCharacter, isScrolling, containerRef])

  // Keyboard navigation
  useEffect(() => {
    const handleKeyPress = (e: KeyboardEvent) => {
      if (isScrolling) return

      switch (e.key) {
        case 'ArrowDown':
        case 'ArrowRight':
        case ' ':
          e.preventDefault()
          nextCharacter()
          break
        case 'ArrowUp':
        case 'ArrowLeft':
          e.preventDefault()
          prevCharacter()
          break
        case 'Home':
          e.preventDefault()
          scrollToCharacter(0)
          break
        case 'End':
          e.preventDefault()
          scrollToCharacter(totalCharacters - 1)
          break
        default:
          // Number keys (1-7) for direct navigation
          const num = parseInt(e.key)
          if (num >= 1 && num <= totalCharacters) {
            e.preventDefault()
            scrollToCharacter(num - 1)
          }
      }
    }

    window.addEventListener('keydown', handleKeyPress)
    return () => window.removeEventListener('keydown', handleKeyPress)
  }, [nextCharacter, prevCharacter, scrollToCharacter, totalCharacters, isScrolling])

  // Enhanced scroll handling with debouncing
  useEffect(() => {
    const handleScroll = () => {
      if (isScrolling) return

      if (scrollTimeoutRef.current) {
        clearTimeout(scrollTimeoutRef.current)
      }

      scrollTimeoutRef.current = setTimeout(() => {
        // Find the character most in view
        let maxVisibility = 0
        let mostVisibleIndex = currentCharacter

        characterRefs.current.forEach((ref, index) => {
          if (!ref) return

          const rect = ref.getBoundingClientRect()
          const viewportHeight = window.innerHeight

          // Calculate visibility percentage
          const visibleTop = Math.max(0, rect.top)
          const visibleBottom = Math.min(viewportHeight, rect.bottom)
          const visibleHeight = Math.max(0, visibleBottom - visibleTop)
          const visibility = visibleHeight / viewportHeight

          if (visibility > maxVisibility) {
            maxVisibility = visibility
            mostVisibleIndex = index
          }
        })

        if (mostVisibleIndex !== currentCharacter && maxVisibility > 0.3) {
          setCurrentCharacter(mostVisibleIndex)
        }
      }, 100)
    }

    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => {
      window.removeEventListener('scroll', handleScroll)
      if (scrollTimeoutRef.current) {
        clearTimeout(scrollTimeoutRef.current)
      }
    }
  }, [currentCharacter, isScrolling])

  return {
    currentCharacter,
    setCharacterRef,
    nextCharacter,
    prevCharacter,
    scrollToCharacter,
    isScrolling,
    totalCharacters
  }
}