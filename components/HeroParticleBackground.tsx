"use client"

import React, { useEffect, useRef } from 'react'

declare global {
  interface Window {
    THREE?: any;
    particleSystem?: any;
    scene?: any;
    camera?: any;
    renderer?: any;
  }
}

export default function HeroParticleBackground() {
  const containerRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (!containerRef.current) return

    // Create wrapper div exactly like in your original file
    const wrapper = document.createElement('div')
    wrapper.className = 'wrapper'
    wrapper.style.cssText = 'width: 100%; height: 100%; position: absolute; top: 0; left: 0; z-index: 1;'

    // Add the exact CSS from your file
    const style = document.createElement('style')
    style.textContent = '.wrapper{width:100%;height:100%;position:relative;overflow:hidden;}'
    document.head.appendChild(style)

    console.log('Loading your exact particle system from bgparticlehero.txt...')

    // Load and execute your exact particle system
    fetch('/Comps/bgparticlehero.txt')
      .then(response => {
        if (!response.ok) throw new Error('Failed to load particle system')
        return response.text()
      })
      .then(content => {
        console.log('File loaded successfully, extracting JavaScript...')

        // Extract JS part (everything after "Js:")
        const jsStart = content.indexOf('Js:')
        if (jsStart === -1) {
          throw new Error('No JavaScript section found')
        }

        const jsContent = content.substring(jsStart + 3)
        console.log('JavaScript extracted, length:', jsContent.length)

        // Execute the script in a way that it can access the wrapper
        const script = document.createElement('script')

        // Wrap the code to ensure it targets our wrapper
        script.textContent = `
          (function() {
            try {
              // Store original document.body
              const originalBody = document.body;

              // Temporarily redirect document.body to our wrapper
              Object.defineProperty(document, 'body', {
                get: function() { return document.querySelector('.wrapper') || originalBody; },
                configurable: true
              });

              ${jsContent}

              // Restore original document.body
              Object.defineProperty(document, 'body', {
                get: function() { return originalBody; },
                configurable: true
              });

              console.log('Your particle system initialized successfully!');
            } catch (error) {
              console.error('Error initializing particle system:', error);
              // Restore document.body on error
              Object.defineProperty(document, 'body', {
                get: function() { return document.body; },
                configurable: true
              });
            }
          })();
        `

        document.head.appendChild(script)

        // Check if the system initialized
        setTimeout(() => {
          const canvas = wrapper.querySelector('canvas')
          if (canvas) {
            console.log('✓ Canvas found - your particle system is running!')

            // Hide debug controls and modify colors to white
            const hideControlsStyle = document.createElement('style')
            hideControlsStyle.textContent = `
              .dg.ac { display: none !important; }
              .dg { display: none !important; }
            `
            document.head.appendChild(hideControlsStyle)
            console.log('✓ Debug controls hidden')

            const ctx = canvas.getContext('2d')
            if (ctx) {
              console.log('✓ 2D context found')
            }

            const webglCtx = canvas.getContext('webgl') || canvas.getContext('webgl2')
            if (webglCtx) {
              console.log('✓ WebGL context found - this is your Three.js particle system!')
            }
          } else {
            console.warn('⚠ No canvas found - system may not have initialized properly')
          }
        }, 1000)

      })
      .catch(error => {
        console.error('Failed to load your particle system:', error)
        console.log('Creating enhanced fallback that matches CodePen style...')

        // Enhanced fallback that tries to match CodePen particle systems
        createEnhancedParticleSystem(wrapper)
      })

    containerRef.current.appendChild(wrapper)

    return () => {
      // Cleanup
      if (document.head.contains(style)) {
        document.head.removeChild(style)
      }

      // Clean up any scripts we added
      const scripts = Array.from(document.head.querySelectorAll('script'))
      scripts.forEach(script => {
        if (script.textContent && script.textContent.includes('particleSystem')) {
          try {
            document.head.removeChild(script)
          } catch (e) {
            // Already removed
          }
        }
      })

      if (containerRef.current && wrapper.parentNode) {
        containerRef.current.removeChild(wrapper)
      }
    }
  }, [])

  return (
    <div
      ref={containerRef}
      style={{
        position: 'absolute',
        top: 0,
        left: 0,
        width: '100%',
        height: '100%',
        zIndex: -8,
        pointerEvents: 'none',
        clipPath: 'none'
      }}
    />
  )
}

// Enhanced fallback function
function createEnhancedParticleSystem(wrapper: HTMLElement) {
  const canvas = document.createElement('canvas')
  const ctx = canvas.getContext('2d')

  if (!ctx) return

  wrapper.appendChild(canvas)

  const resizeCanvas = () => {
    canvas.width = window.innerWidth
    canvas.height = window.innerHeight
  }
  resizeCanvas()

  canvas.style.position = 'absolute'
  canvas.style.top = '0'
  canvas.style.left = '0'
  canvas.style.zIndex = '1'
  canvas.style.background = 'transparent'

  // Enhanced particle system with network connections
  const particles: any[] = []
  const particleCount = 150
  const connectionDistance = 120

  // Mouse tracking
  let mouse = { x: 0, y: 0 }
  const handleMouseMove = (e: MouseEvent) => {
    const rect = canvas.getBoundingClientRect()
    mouse.x = e.clientX - rect.left
    mouse.y = e.clientY - rect.top
  }
  canvas.addEventListener('mousemove', handleMouseMove)

  // Create particles
  for (let i = 0; i < particleCount; i++) {
    particles.push({
      x: Math.random() * canvas.width,
      y: Math.random() * canvas.height,
      vx: (Math.random() - 0.5) * 1.5,
      vy: (Math.random() - 0.5) * 1.5,
      size: Math.random() * 2 + 1,
      opacity: Math.random() * 0.8 + 0.2,
hue: 0 // Pure white particles
    })
  }

  function animate() {
    // Clear canvas for transparency (no trail effect)
    ctx.clearRect(0, 0, canvas.width, canvas.height)

    particles.forEach((particle, i) => {
      // Update position
      particle.x += particle.vx
      particle.y += particle.vy

      // Bounce off edges
      if (particle.x < 0 || particle.x > canvas.width) particle.vx *= -1
      if (particle.y < 0 || particle.y > canvas.height) particle.vy *= -1

      // Keep in bounds
      particle.x = Math.max(0, Math.min(canvas.width, particle.x))
      particle.y = Math.max(0, Math.min(canvas.height, particle.y))

      // Mouse interaction
      const dx = mouse.x - particle.x
      const dy = mouse.y - particle.y
      const distance = Math.sqrt(dx * dx + dy * dy)

      if (distance < 100) {
        const force = (100 - distance) / 1000
        particle.vx += dx * force
        particle.vy += dy * force
      }

      // Apply friction
      particle.vx *= 0.995
      particle.vy *= 0.995

      // Draw particle with glow
      const gradient = ctx.createRadialGradient(
        particle.x, particle.y, 0,
        particle.x, particle.y, particle.size * 4
      )
      gradient.addColorStop(0, `rgba(255, 255, 255, ${particle.opacity})`)
      gradient.addColorStop(0.3, `rgba(255, 255, 255, ${particle.opacity * 0.6})`)
      gradient.addColorStop(1, `rgba(255, 255, 255, 0)`)

      ctx.fillStyle = gradient
      ctx.beginPath()
      ctx.arc(particle.x, particle.y, particle.size * 2, 0, Math.PI * 2)
      ctx.fill()

      // Draw connections
      for (let j = i + 1; j < particles.length; j++) {
        const other = particles[j]
        const dx = other.x - particle.x
        const dy = other.y - particle.y
        const distance = Math.sqrt(dx * dx + dy * dy)

        if (distance < connectionDistance) {
          const opacity = (1 - distance / connectionDistance) * 0.4
          ctx.strokeStyle = `rgba(255, 255, 255, ${opacity * 0.6})`
          ctx.lineWidth = 0.8
          ctx.beginPath()
          ctx.moveTo(particle.x, particle.y)
          ctx.lineTo(other.x, other.y)
          ctx.stroke()
        }
      }
    })

    requestAnimationFrame(animate)
  }

  window.addEventListener('resize', resizeCanvas)
  animate()

  console.log('✓ Enhanced fallback particle system started with network connections')
}