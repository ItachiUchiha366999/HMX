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
        model.position.set(12, -17, 0)
        model.rotation.y = Math.PI / 12 // 15-degree rotation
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
            model.position.set(12, -40, 0)
            model.rotation.y = Math.PI / 12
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
      <mesh position={[12, -15, 0]} rotation={[0, Math.PI / 12, 0]} scale={[1.5, 3, 1]}>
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

function Scene3D() {
  const groupRef = useRef<THREE.Group>(null)
  const [hdrTexture, setHdrTexture] = useState<THREE.Texture | null>(null)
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

  // Set up fog - DISABLED to allow shader background to show through
  // useEffect(() => {
  //   scene.fog = new THREE.FogExp2(0x000000, 0.08)
  // }, [scene])

  // Static camera and lighting setup
  useFrame(() => {
    // Static camera position focused on humanoid's upper portion
    camera.position.x = 18
    camera.position.z = 10
    camera.position.y = -6
    camera.lookAt(12, -8, 0)

    // Keep group stable
    if (groupRef.current) {
      groupRef.current.rotation.set(0, 0, 0)
    }
  })

  return (
    <>
      <group ref={groupRef}>
        {/* Static lighting for the humanoid */}
        <pointLight color={0x85ccb8} intensity={2.8} distance={20} position={[8, 3, 16]} />
        <pointLight color={0x9f85cc} intensity={2.8} distance={20} position={[-8, 3, 16]} />
        
        <Suspense fallback={null}>
          <HumanoidModel envMap={hdrTexture} />
        </Suspense>
      </group>

      <PostProcessing />
    </>
  )
}

export default function HumanoidModel3D() {
  return (
    <div className="fixed inset-0 w-full h-full" style={{ zIndex: -100 }}>
      <Canvas
        camera={{ position: [18, -6, 10], fov: 45, near: 0.1, far: 1000 }}
        gl={{ antialias: true, alpha: true }}
        onCreated={({ gl }) => {
          gl.setClearColor(0x000000, 0) // Fully transparent background
          gl.setClearAlpha(0) // Ensure alpha is 0
          if (typeof window !== 'undefined') {
            gl.setPixelRatio(window.devicePixelRatio)
          }
        }}
      >
        <Scene3D />
      </Canvas>
    </div>
  )
}