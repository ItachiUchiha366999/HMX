"use client"


const fragmentShader = `
  uniform float time;
  uniform vec2 resolution;
  uniform float scrollOffset;
  varying vec2 vUv;
  
  // Balanced light and dark Aurora colors
  vec3 color1 = vec3(0.08, 0.06, 0.12); // Deep dark purple
  vec3 color2 = vec3(0.35, 0.28, 0.45); // Medium purple-gray
  vec3 color3 = vec3(0.18, 0.22, 0.35); // Dark blue accent
  vec3 color4 = vec3(0.45, 0.38, 0.52); // Light purple highlight
  
  // Noise function
  float noise(vec2 p) {
    return fract(sin(dot(p, vec2(12.9898, 78.233))) * 43758.5453);
  }
  
  // Simplified fractal noise for better performance
  float fbm(vec2 p) {
    float value = 0.0;
    float amplitude = 0.5;
    for(int i = 0; i < 2; i++) {
      value += amplitude * noise(p);
      p *= 2.0;
      amplitude *= 0.5;
    }
    return value;
  }
  
  void main() {
    vec2 uv = vUv;
    
    // Create moving gradient influenced by scroll
    vec2 pos = uv + time * 0.05 + scrollOffset * 0.001;
    
    // Simplified noise pattern
    float noiseVal = fbm(uv * 4.0 + time * 0.2 + scrollOffset * 0.001);
    
    // Simplified gradients
    float gradient1 = sin(uv.x * 3.14159 + time * 0.2 + scrollOffset * 0.005) * 0.5 + 0.5;
    float gradient2 = sin(uv.y * 2.0 + time * 0.15 + scrollOffset * 0.003) * 0.5 + 0.5;
    
    // Simplified gradient combination
    float combinedGradient = (gradient1 + gradient2 * 0.7) / 1.7;
    combinedGradient += noiseVal * 0.3;
    
    // Simplified color mixing
    vec3 baseLayer = mix(color1, color2, combinedGradient);
    vec3 midLayer = mix(color2, color3, gradient2 + noiseVal * 0.2);
    
    // Simplified blending
    float layerMix = sin(combinedGradient * 4.0 + time * 0.1) * 0.5 + 0.5;
    vec3 finalColor = mix(baseLayer, midLayer, layerMix * 0.5);
    
    // Simplified brightness variation
    finalColor *= 0.8 + 0.2 * sin(time * 0.3 + uv.x * 2.0 + scrollOffset * 0.005);
    
    // Softer vignette for better composition
    float vignette = 1.0 - length(uv - 0.5) * 0.9;
    finalColor *= vignette;
    
    // Balanced overall brightness
    finalColor *= 0.85;
    
    gl_FragColor = vec4(finalColor, 1.0);
  }
`

import { useRef, useEffect, useState, Suspense } from "react"
import { Canvas, useFrame, useThree, useLoader } from "@react-three/fiber"
import { EffectComposer, Bloom } from "@react-three/postprocessing"
import { RGBELoader } from "three/examples/jsm/loaders/RGBELoader.js"
import { GLTFLoader } from "three/examples/jsm/loaders/GLTFLoader.js"
import * as THREE from "three"
// Removed GSAP imports to prevent conflicts

const vertexShader = `
  varying vec2 vUv;
  void main() {
type PositionConfig = {
  id: string;
  position: { x: number; y: number; z: number };
  rotation: { x: number; y: number; z: number };
  scale: number;
};

export default function ThreeBackground({
  className = "",
  style = {},
  positions
}: {
  className?: string;
  style?: React.CSSProperties;
  positions?: PositionConfig[];
}) {
  // Use custom positions if provided, else default
  const positionArray = positions ?? arrPositionModel;

  useEffect(() => {
    if (positions) {
      arrPositionModel.splice(0, arrPositionModel.length, ...positionArray);
    }
  }, [positions]);

  return (
    <div
      className={className}
      style={style}
    >
      <Canvas
        camera={{ position: [0, 0, 15], fov: 45 }}
        gl={{
          antialias: false,
          alpha: true,
          powerPreference: "high-performance"
        }}
        frameloop="always"
        onCreated={({ gl }) => {
          gl.setClearColor(0x000000, 1);
          gl.setPixelRatio(Math.min(window?.devicePixelRatio || 1, 1.5));
        }}
      >
        <Scene />
      </Canvas>
    </div>
  );
    
    gl_FragColor = vec4(finalColor, 1.0);
  }
`

function BackgroundShader({ scrollOffset, time }: { scrollOffset: number; time: number }) {
  const { size } = useThree()
  const materialRef = useRef<THREE.ShaderMaterial>(null)

  // Update uniforms every frame like in the original
  useFrame(() => {
    if (materialRef.current) {
      materialRef.current.uniforms.time.value = time
      materialRef.current.uniforms.scrollOffset.value = scrollOffset
      materialRef.current.uniforms.resolution.value.set(size.width, size.height)
    }
  })

  return (
    <mesh renderOrder={-1}>
      <planeGeometry args={[2, 2]} />
      <shaderMaterial
        ref={materialRef}
        vertexShader={vertexShader}
        fragmentShader={fragmentShader}
        uniforms={{
          time: { value: time },
          resolution: { value: new THREE.Vector2(size.width, size.height) },
          scrollOffset: { value: scrollOffset },
        }}
        depthWrite={false}
        depthTest={false}
      />
    </mesh>
  )
}

function HumanoidModel({ envMap }: { envMap: THREE.Texture | null }) {
  const [gltf, setGltf] = useState<any>(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const gltfLoader = new GLTFLoader()
    setLoading(true)
    
    // Try local first, then fallback to remote
    const loadModel = (url: string, isAlternative = false) => {
      gltfLoader.load(
        url,
        (model) => {
          console.log(`Model loaded ${isAlternative ? '(alternative)' : ''}:`, model)
          setGltf(model)
          setLoading(false)
          
          const scene = model.scene
          scene.traverse((child: any) => {
            if (child.isMesh && child.material) {
              if (Array.isArray(child.material)) {
                child.material.forEach((material: any) => {
                  material.envMap = envMap
                  material.envMapIntensity = 1.2
                  material.needsUpdate = true
                })
              } else {
                child.material.envMap = envMap
                child.material.envMapIntensity = 1.2
                child.material.needsUpdate = true
              }
            }
          })


          
          scene.scale.setScalar(12) // Larger scale for close-up hero view
          scene.position.set(10, -10, 0) // Right side, slightly higher for hero
        },
        (progress) => {
          console.log(`Loading: ${(progress.loaded / progress.total * 100).toFixed(1)}%`)
        },
        (error) => {
          console.error(`Error loading ${isAlternative ? 'alternative ' : ''}model:`, error)
          if (!isAlternative) {
            loadModel('https://github.com/ParthDeshpande12/humanoid/raw/main/humanoid-robot%20(1).glb', true)
          } else {
            setLoading(false)
          }
        }
      )
    }

    loadModel('https://raw.githubusercontent.com/ParthDeshpande12/humanoid/main/humanoid-robot%20(1).glb')
  }, [envMap])

  if (loading) {
    console.log('Model still loading, showing fallback')
    return <FallbackModel envMap={envMap} />
  }
  if (gltf) {
    console.log('Model loaded, displaying primitive')
    return <primitive object={gltf.scene} />
  }
  console.log('No model loaded, showing fallback')
  return <FallbackModel envMap={envMap} />
}

function FallbackModel({ envMap }: { envMap: THREE.Texture | null }) {
  console.log('Rendering fallback model')
  return (
    <mesh position={[4, -2, 0]} scale={[1.5, 4, 1]}> {/* Match humanoid position */}
      <boxGeometry args={[1, 2, 0.5]} />
      <meshStandardMaterial
        color={0x888888} // Brighter for better visibility
        envMap={envMap}
        envMapIntensity={1.2}
        metalness={0.6}
        roughness={0.4}
        emissive={0x222222} // Add slight glow
      />
    </mesh>
  )
}

function Scene() {
  const groupRef = useRef<THREE.Group>(null)
  const light1Ref = useRef<THREE.PointLight>(null)
  const light2Ref = useRef<THREE.PointLight>(null)

  const [scrollY, setScrollY] = useState(0)
  const [currentScrollY, setCurrentScrollY] = useState(0)
  const [theta, setTheta] = useState(0)

  const { camera, scene } = useThree()

  // Load HDR environment - exact same as vanilla code
  const hdrTexture = useLoader(
    RGBELoader,
    'https://raw.githubusercontent.com/miroleon/gradient_hdr_freebie/main/Gradient_HDR_Freebies/ml_gradient_freebie_01.hdr'
  )

  useEffect(() => {
    if (hdrTexture) {
      hdrTexture.mapping = THREE.EquirectangularReflectionMapping
      scene.environment = hdrTexture
    }
  }, [hdrTexture, scene])

  // Removed GSAP ScrollTrigger - keeping model completely stable

  useEffect(() => {
    const handleScroll = () => {
      setScrollY(window.pageYOffset)
    }

    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  // Smooth animation loop with scroll-based transitions
  useFrame(() => {
    // Keep theta for all animations
    setTheta((prev) => prev + 0.001) // Slower for smoother effects

    // Smooth scroll interpolation
    setCurrentScrollY((prev) => prev + (scrollY - prev) * 0.05)

    // Calculate scroll progress (0 = top, 1 = scrolled down)
    const maxScroll = typeof window !== 'undefined' ? document.body.scrollHeight - window.innerHeight : 1000
    const scrollProgress = Math.min(currentScrollY / (maxScroll * 0.6), 1) // Use first 60% of scroll

    // Camera transitions: Close-up in hero, zoom out for services
    const heroDistance = 12  // Close for hero section
    const serviceDistance = 20 // Far for services section
    const cameraDistance = heroDistance + (serviceDistance - heroDistance) * scrollProgress
    
    camera.position.x = Math.sin(theta * 0.1) * 2 + cameraDistance * 0.6 // Gentle sway
    camera.position.z = cameraDistance
    camera.position.y = 3 + Math.cos(theta * 0.15) * 1 // Gentle vertical float

    // Model rotation and scaling based on scroll
    if (groupRef.current) {
      // Smooth rotation on Y and Z axes based on scroll
      groupRef.current.rotation.y = scrollProgress * Math.PI * 0.5 // Y axis: up to 90 degrees
      groupRef.current.rotation.z = scrollProgress * Math.PI * 0.25 // Z axis: up to 45 degrees

      // Slight scale adjustment for better visibility
      const scale = 1 - scrollProgress * 0.2
      groupRef.current.scale.setScalar(scale)
    }

    // Slow-moving dynamic lights for beautiful effects
    if (light1Ref.current) {
      light1Ref.current.position.x = Math.sin(theta * 0.3) * 6 + 8
      light1Ref.current.position.z = Math.cos(theta * 0.3) * 6 + 4
      light1Ref.current.position.y = 5 + Math.sin(theta * 0.2) * 2
    }

    if (light2Ref.current) {
      light2Ref.current.position.x = -Math.sin(theta * 0.25) * 8 - 2
      light2Ref.current.position.z = -Math.cos(theta * 0.25) * 6 - 2
      light2Ref.current.position.y = -2 + Math.cos(theta * 0.18) * 3
    }

    // Camera always looks at the model (straight ahead)
    camera.lookAt(4, 0, 0)
  })

  return (
    <>
      <BackgroundShader scrollOffset={currentScrollY} time={theta} />

      {/* Dynamic fog that subtly changes with time */}
      <fogExp2 attach="fog" args={[0x000000, 0.06 + Math.sin(theta * 0.1) * 0.02]} />

      <group ref={groupRef}>
        {/* Dynamic point lights with varying intensity */}
        <pointLight 
          ref={light1Ref} 
          color={0x85ccb8} 
          intensity={2.4 + Math.sin(theta * 0.4) * 0.6} 
          distance={25} 
          position={[0, 3, 2]} 
        />
        <pointLight 
          ref={light2Ref} 
          color={0x9f85cc} 
          intensity={2.4 + Math.cos(theta * 0.35) * 0.6} 
          distance={25} 
          position={[0, 3, 2]} 
        />
        
        {/* Additional ambient rim light for model definition */}
        <pointLight 
          color={0xffffff} 
          intensity={0.8 + Math.sin(theta * 0.2) * 0.3}
          distance={15}
          position={[6, 0, 2]}
        />

        <Suspense fallback={<FallbackModel envMap={hdrTexture} />}>
          <HumanoidModel envMap={hdrTexture} />
        </Suspense>
      </group>

      {/* Dynamic POST PROCESSING that responds to lighting */}
      <EffectComposer multisampling={0}>
        <Bloom
          intensity={0.7 + Math.sin(theta * 0.3) * 0.2}
          luminanceThreshold={0.15}
          luminanceSmoothing={0.6}
        />
      </EffectComposer>
    </>
  )
}
