"use client"

import React, { useEffect, useRef } from 'react'
import * as THREE from 'three'

const StarfieldBackground: React.FC = () => {
  const starfieldRef = useRef<HTMLDivElement>(null)
  const animationFrameRef = useRef<number>()

  // Create starfield background
  useEffect(() => {
    if (!starfieldRef.current || typeof window === 'undefined') return

    let HEIGHT = window.innerHeight
    let WIDTH = window.innerWidth
    let aspectRatio = WIDTH / HEIGHT
    let fieldOfView = 75
    let nearPlane = 1
    let farPlane = 5000
    let mouseX = 0
    let mouseY = 0

    const scene = new THREE.Scene()
    const camera = new THREE.PerspectiveCamera(fieldOfView, aspectRatio, nearPlane, farPlane)
    const renderer = new THREE.WebGLRenderer({
      alpha: true,
      antialias: false, // Disable for better performance
      powerPreference: "high-performance" // Use dedicated GPU if available
    })

    // Create starfield with reduced count for better performance
    const geometry = new THREE.BufferGeometry()
    const starQty = 500 // Reduced from 1000 to 500
    const positions = new Float32Array(starQty * 3)

    for (let i = 0; i < starQty * 3; i += 3) {
      positions[i] = Math.random() * farPlane - (farPlane * 0.5)
      positions[i + 1] = Math.random() * farPlane - (farPlane * 0.5)
      positions[i + 2] = Math.random() * farPlane - (farPlane * 0.5)
    }

    geometry.setAttribute('position', new THREE.BufferAttribute(positions, 3))

    const material = new THREE.PointsMaterial({
      size: 4, // Reduced from 6 to 4
      opacity: 0.8, // Reduced from 1.0 to 0.8
      color: 0xffffff,
      transparent: true,
      sizeAttenuation: false // Disable perspective scaling for better performance
    })

    const stars = new THREE.Points(geometry, material)
    scene.add(stars)

    // Initialize renderer
    starfieldRef.current.appendChild(renderer.domElement)
    camera.position.z = 1070 * 3.5
    renderer.setClearColor(0x000000, 0) // Transparent background
    renderer.setPixelRatio(window.devicePixelRatio)
    renderer.setSize(WIDTH, HEIGHT)

    // Animation with optimizations
    let lastFrameTime = 0
    const targetFPS = 60
    const frameInterval = 1000 / targetFPS

    function render(currentTime: number) {
      // Only render if enough time has passed (throttle to 60fps)
      if (currentTime - lastFrameTime < frameInterval) {
        return
      }
      lastFrameTime = currentTime

      // Reduced rotation sensitivity for smoother animation
      stars.rotation.x += (mouseX - stars.rotation.x) * 0.00001
      stars.rotation.y += (mouseY - stars.rotation.y) * 0.00001

      renderer.render(scene, camera)
    }

    function animate(currentTime: number) {
      animationFrameRef.current = requestAnimationFrame(animate)
      render(currentTime)
    }

    function onWindowResize() {
      const w = window.innerWidth
      const h = window.innerHeight
      camera.aspect = w / h
      camera.updateProjectionMatrix()
      renderer.setSize(w, h)
    }

    function onMouseMove(e: MouseEvent) {
      const windowHalfX = WIDTH / 2
      const windowHalfY = HEIGHT / 2
      mouseX = e.clientX - windowHalfX
      mouseY = e.clientY - windowHalfY
    }

    window.addEventListener('resize', onWindowResize, false)
    document.addEventListener('mousemove', onMouseMove, false)

    animate(0)

    return () => {
      // Cancel animation frame
      if (animationFrameRef.current) {
        cancelAnimationFrame(animationFrameRef.current)
      }

      window.removeEventListener('resize', onWindowResize)
      document.removeEventListener('mousemove', onMouseMove)

      if (starfieldRef.current && renderer.domElement && starfieldRef.current.contains(renderer.domElement)) {
        starfieldRef.current.removeChild(renderer.domElement)
      }

      renderer.dispose()
      geometry.dispose()
      material.dispose()
    }
  }, [])

  return (
    <>
      {/* Black background layer */}
      <div
        className="fixed inset-0 w-full h-full pointer-events-none"
        style={{
          zIndex: -10,
          backgroundColor: '#000000'
        }}
      />
      {/* Starfield layer */}
      <div
        id="starfield"
        ref={starfieldRef}
        className="fixed inset-0 w-full h-full pointer-events-none"
        style={{ zIndex: -6, opacity: 0.8 }}
      />
    </>
  )
}

export default StarfieldBackground