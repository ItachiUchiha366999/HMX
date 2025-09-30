"use client"

import { useRef, useEffect, useState, Suspense } from "react"
import { Canvas, useFrame, useThree } from "@react-three/fiber"
import { RGBELoader } from "three/examples/jsm/loaders/RGBELoader.js"
import { GLTFLoader } from "three/examples/jsm/loaders/GLTFLoader.js"
import { EffectComposer } from "three/examples/jsm/postprocessing/EffectComposer.js"
import { RenderPass } from "three/examples/jsm/postprocessing/RenderPass.js"
import { AfterimagePass } from "three/examples/jsm/postprocessing/AfterimagePass.js"
import { UnrealBloomPass } from "three/examples/jsm/postprocessing/UnrealBloomPass.js"
import * as THREE from "three"

const vertexShader = `
  varying vec2 vUv;
  void main() {
    vUv = uv;
    gl_Position = vec4(position, 1.0);
  }
`

const fragmentShader = `
  uniform float time;
  uniform vec2 resolution;
  uniform float scrollOffset;
  varying vec2 vUv;
  
  void main() {
    vec2 uv = vUv;
    
    // Very subtle aurora effect
    float wave1 = sin(uv.x * 1.5 + time * 0.3) * 0.5 + 0.5;
    float wave2 = sin(uv.y * 1.0 + time * 0.2) * 0.5 + 0.5;
    
    // Very low intensity colors
    vec3 color = vec3(0.0);
    color.r = wave1 * 0.05;
    color.g = wave2 * 0.08;
    color.b = (wave1 + wave2) * 0.06;
    
    // Make it very subtle and transparent
    color *= 0.2;
    
    gl_FragColor = vec4(color, 0.3);
  }
`

function ShaderPlane() {
  const { size } = useThree()
  const materialRef = useRef<THREE.ShaderMaterial>(null)

  useEffect(() => {
    if (materialRef.current) {
      materialRef.current.uniforms.resolution.value.set(size.width, size.height)
    }
  }, [size])

  useFrame((state) => {
    if (materialRef.current) {
      const currentTime = state.clock.elapsedTime
      
      materialRef.current.uniforms.time.value = currentTime
      materialRef.current.uniforms.scrollOffset.value = 0
    }
  })

  return (
    <mesh renderOrder={-1} position={[0, 0, -1]}>
      <planeGeometry args={[4, 4]} />
      <shaderMaterial
        ref={materialRef}
        vertexShader={vertexShader}
        fragmentShader={fragmentShader}
        uniforms={{
          time: { value: 0.0 },
          resolution: { value: new THREE.Vector2(size.width, size.height) },
          scrollOffset: { value: 0.0 },
        }}
        transparent={true}
        depthWrite={false}
        depthTest={false}
      />
    </mesh>
  )
}

function HumanoidModel({ envMap }: { envMap: THREE.Texture | null }) {
  const [gltf, setGltf] = useState<any>(null)
  const [fallback, setFallback] = useState(false)

  useEffect(() => {
    const gltfLoader = new GLTFLoader()
    console.log("Loading humanoid model...")

    gltfLoader.load(
      "https://raw.githubusercontent.com/ParthDeshpande12/humanoid/main/humanoid-robot%20(1).glb",
      (loadedGltf) => {
        console.log("Humanoid model loaded successfully!")
        const model = loadedGltf.scene

        model.traverse((child: any) => {
          if (child.isMesh && child.material) {
            if (Array.isArray(child.material)) {
              child.material.forEach((material: any) => {
                material.envMap = envMap
                material.envMapIntensity = 1.8
                material.needsUpdate = true
              })
            } else {
              child.material.envMap = envMap
              child.material.envMapIntensity = 1.8
              child.material.needsUpdate = true
            }
          }
        })

        model.scale.setScalar(12)
        model.position.set(30, -17, 0) // Shifted more to the right
        model.rotation.y = -Math.PI / 6 // -30 degrees Y rotation
        model.rotation.x = 0
        model.rotation.z = 0
        setGltf(loadedGltf)
      },
      (progress) => {
        console.log(`Humanoid loading: ${(progress.loaded / progress.total * 100).toFixed(1)}%`)
      },
      (error) => {
        console.error("Primary URL failed, trying alternative...")
        gltfLoader.load(
          "https://github.com/ParthDeshpande12/humanoid/raw/main/humanoid-robot%20(1).glb",
          (altGltf) => {
            console.log("Alternative humanoid model loaded!")
            const model = altGltf.scene

            model.traverse((child: any) => {
              if (child.isMesh && child.material) {
                if (Array.isArray(child.material)) {
                  child.material.forEach((material: any) => {
                    material.envMap = envMap
                    material.envMapIntensity = 1.8
                  })
                } else {
                  child.material.envMap = envMap
                  child.material.envMapIntensity = 1.8
                }
              }
            })

            model.scale.setScalar(15)
            model.position.set(30, -40, 0) // Shifted more to the right
            model.rotation.y = -Math.PI / 6 // -30 degrees Y rotation
            model.rotation.x = 0
            model.rotation.z = 0
            setGltf(altGltf)
          },
          undefined,
          (altError) => {
            console.error("Both URLs failed, using fallback")
            setFallback(true)
          }
        )
      }
    )
  }, [envMap])

  if (fallback) {
    return (
      <mesh position={[30, -15, 0]} rotation={[0, -Math.PI / 6, 0]} scale={[1.5, 3, 1]}>
        <boxGeometry args={[1, 2, 0.8]} />
        <meshStandardMaterial
          color={0xaaaaaa}
          envMap={envMap}
          envMapIntensity={1.8}
          metalness={0.7}
          roughness={0.3}
          emissive={0x222222}
        />
      </mesh>
    )
  }

  return gltf ? <primitive object={gltf.scene} /> : null
}

function PostProcessing() {
  const { gl, scene, camera, size } = useThree()
  const composerRef = useRef<EffectComposer>()

  useEffect(() => {
    const composer = new EffectComposer(gl)
    const renderScene = new RenderPass(scene, camera)
    const afterimagePass = new AfterimagePass()
    afterimagePass.uniforms["damp"].value = 0.88

    const bloomPass = new UnrealBloomPass(new THREE.Vector2(size.width, size.height), 1.2, 0.4, 0.85)
    bloomPass.threshold = 0.1
    bloomPass.strength = 1.2
    bloomPass.radius = 1.2

    composer.addPass(renderScene)
    composer.addPass(afterimagePass)
    composer.addPass(bloomPass)

    composerRef.current = composer
  }, [gl, scene, camera, size])

  useFrame(() => {
    if (composerRef.current) {
      composerRef.current.render()
    }
  }, 1)

  return null
}

function CombinedScene() {
  const groupRef = useRef<THREE.Group>(null)
  const light1Ref = useRef<THREE.PointLight>(null)
  const light2Ref = useRef<THREE.PointLight>(null)
  const light3Ref = useRef<THREE.PointLight>(null)
  const light4Ref = useRef<THREE.PointLight>(null)
  const [hdrTexture, setHdrTexture] = useState<THREE.Texture | null>(null)
  const [currentSection, setCurrentSection] = useState<'hero' | 'services'>('hero')
  const { camera, scene } = useThree()

  // Load HDR environment
  useEffect(() => {
    const hdrEquirect = new RGBELoader()
      .setPath("https://raw.githubusercontent.com/miroleon/gradient_hdr_freebie/main/Gradient_HDR_Freebies/")
      .load("ml_gradient_freebie_01.hdr", () => {
        hdrEquirect.mapping = THREE.EquirectangularReflectionMapping
        scene.environment = hdrEquirect
        setHdrTexture(hdrEquirect)
      })
  }, [scene])

  // Section detection using Intersection Observer
  useEffect(() => {
    const heroSection = document.getElementById('banner')
    const servicesSection = document.getElementById('description')
    
    if (!heroSection || !servicesSection) return

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            if (entry.target.id === 'banner') {
              setCurrentSection('hero')
            } else if (entry.target.id === 'description') {
              setCurrentSection('services')
            }
          }
        })
      },
      {
        threshold: 0.5, // Trigger when 50% of section is visible
        rootMargin: '-20% 0px -20% 0px' // Add some margin to prevent rapid switching
      }
    )

    observer.observe(heroSection)
    observer.observe(servicesSection)

    return () => {
      observer.disconnect()
    }
  }, [])

  // Camera and lighting animation
  useFrame((state) => {
    const scrollY = typeof window !== 'undefined' ? window.pageYOffset : 0
    const time = state.clock.elapsedTime
    
    // Fixed camera position focused on the shifted model
    camera.position.x = 28 // Reverted camera position
    camera.position.z = 12
    camera.position.y = -6
    camera.lookAt(25, -8, 0) // Reverted look-at position

    // Model breathing effect - very subtle
    if (groupRef.current) {
      // Very gentle breathing animation for all sections
      const breathingIntensity = currentSection === 'services' ? 1.2 : 1.0 // Slightly more in services
      
      // Minimal breathing effect - just scale
      const breathingScale = 1.0 + Math.sin(time * 0.4) * 0.015 * breathingIntensity // Very subtle scale breathing
      
      groupRef.current.scale.setScalar(breathingScale)
      
      // Keep position and rotation stable
      groupRef.current.position.y = 0
      groupRef.current.rotation.x = 0
      groupRef.current.rotation.y = 0
      groupRef.current.rotation.z = 0
    }

    // Animate the lights - simple left-right movement, no Y-axis, no circles
    const intensityMultiplier = currentSection === 'services' ? 1.3 : 1.0 // Brighter lights in services section
    
    if (light1Ref.current) {
      light1Ref.current.position.set(
        30 + Math.sin(time * 0.1) * 2, // Simple left-right movement
        -10, // Fixed Y position
        2 + Math.sin(time * 0.08) * 1 // Gentle front-back movement
      )
      light1Ref.current.intensity = 3.5 * intensityMultiplier
    }

    if (light2Ref.current) {
      light2Ref.current.position.set(
        30 + Math.cos(time * 0.12) * 1.5,
        -8, // Fixed Y position
        4 + Math.cos(time * 0.09) * 0.8
      )
      light2Ref.current.intensity = 3.2 * intensityMultiplier
    }

    if (light3Ref.current) {
      light3Ref.current.position.set(
        28 + Math.sin(time * 0.07) * 1.8,
        -12, // Fixed Y position
        1 + Math.sin(time * 0.11) * 1.2
      )
      light3Ref.current.intensity = 2.8 * intensityMultiplier
    }

    if (light4Ref.current) {
      light4Ref.current.position.set(
        32 + Math.cos(time * 0.09) * 2.2,
        -6, // Fixed Y position
        3 + Math.cos(time * 0.06) * 0.9
      )
      light4Ref.current.intensity = 3.0 * intensityMultiplier
    }
  })

  return (
    <>
      {/* Shader background plane - renders first */}
      <ShaderPlane />
      
      {/* 3D content group */}
      <group ref={groupRef}>
        {/* Animated rotating lights around the humanoid */}
        <pointLight 
          ref={light1Ref}
          color={0x85ccb8} 
          intensity={3.5} 
          distance={25} 
          position={[30, -10, 5]} 
        />
        <pointLight 
          ref={light2Ref}
          color={0x9f85cc} 
          intensity={3.2} 
          distance={25} 
          position={[30, -8, 8]} 
        />
        <pointLight 
          ref={light3Ref}
          color={0xcc8585} 
          intensity={2.8} 
          distance={20} 
          position={[28, -12, 3]} 
        />
        <pointLight 
          ref={light4Ref}
          color={0x85cc9f} 
          intensity={3.0} 
          distance={22} 
          position={[32, -6, 6]} 
        />
        
        <Suspense fallback={null}>
          <HumanoidModel envMap={hdrTexture} />
        </Suspense>
      </group>

      <PostProcessing />
    </>
  )
}

export default function ShaderBackground() {
  return (
    <div className="fixed inset-0 w-full h-full pointer-events-none" style={{ zIndex: -5 }}>
      <Canvas
        camera={{ position: [0, 0, 1], fov: 75, near: 0.1, far: 1000 }}
        gl={{ antialias: true, alpha: true }}
        onCreated={({ gl }) => {
          gl.setClearColor(0x000000, 0)
          if (typeof window !== 'undefined') {
            gl.setPixelRatio(window.devicePixelRatio)
          }
        }}
      >
        <ShaderPlane />
      </Canvas>
    </div>
  )
}