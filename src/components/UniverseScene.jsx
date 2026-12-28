
import { useEffect, useMemo, useRef, Suspense } from 'react'
import { Canvas, useFrame, useThree } from '@react-three/fiber'
import { useGLTF, Center, Environment } from '@react-three/drei'
import * as THREE from 'three'

function getScrollProgress() {
  const about = document.getElementById('about')
  const contact = document.getElementById('contact')

  if (!about || !contact) return 0

  const start = about.getBoundingClientRect().top + window.scrollY
  const end =
    contact.getBoundingClientRect().top +
    window.scrollY +
    contact.offsetHeight -
    window.innerHeight

  const distance = Math.max(end - start, 1)

  return THREE.MathUtils.clamp(
    (window.scrollY - start) / distance,
    0,
    1
  )
}

function Astronaut() {
  const { scene } = useGLTF('/models/astronaut.glb')

  return (
    <Center>
      <primitive object={scene} />
    </Center>
  )
}

function SpaceJourney() {
  const astronaut = useRef()
  const asteroidGroup = useRef()
  const planet = useRef()
  const { camera } = useThree()

  const progress = useRef(0)

  useEffect(() => {
    const update = () => {
      progress.current = getScrollProgress()
    }

    update()
    window.addEventListener('scroll', update, { passive: true })
    window.addEventListener('resize', update)

    return () => {
      window.removeEventListener('scroll', update)
      window.removeEventListener('resize', update)
    }
  }, [])

  const asteroids = useMemo(() => {
  return Array.from({ length: 65 }, (_, i) => {
    const angle = i * 2.399
    const distance = 7 + (i % 6) * 1.2

    return {
      position: [
        Math.cos(angle) * distance,
        Math.sin(angle) * distance * 0.7,
        3 - i * 1.15,
      ],
      scale: 0.05 + (i % 4) * 0.035,
      rotation: [angle, angle * 0.7, angle * 0.4],
    }
  })
}, [])
    
  useFrame((state, delta) => {
    const p = progress.current

    // Camera travels through the environment after the hero.
    const cameraZ = 7 - p * 66

    camera.position.x = THREE.MathUtils.damp(
      camera.position.x,
      Math.sin(p * Math.PI * 2) * 0.45,
      2,
      delta
    )

    camera.position.y = THREE.MathUtils.damp(
      camera.position.y,
      1 - p * 0.7,
      2,
      delta
    )

    camera.position.z = THREE.MathUtils.damp(
      camera.position.z,
      cameraZ,
      2.5,
      delta
    )

    camera.lookAt(
      Math.sin(p * Math.PI * 2) * 0.2,
      -0.2 - p * 0.4,
      cameraZ - 8
    )

    // Astronaut travels with the camera, slightly ahead of it.
    if (astronaut.current) {
      astronaut.current.position.x = 3.5 + Math.sin(p * Math.PI * 2) * 0.2
      astronaut.current.position.y =
        -0.1 + Math.sin(state.clock.elapsedTime * 0.8) * 0.08 - p * 0.25

      astronaut.current.position.z = cameraZ - 7

      astronaut.current.rotation.z =
        -0.14 + Math.sin(state.clock.elapsedTime * 0.5) * 0.035

      astronaut.current.rotation.x = Math.sin(p * Math.PI) * 0.12
    }

    // Slowly rotate nearby asteroids.
    if (asteroidGroup.current) {
      asteroidGroup.current.children.forEach((rock, i) => {
        rock.rotation.x += delta * (0.08 + (i % 3) * 0.04)
        rock.rotation.y += delta * (0.06 + (i % 4) * 0.03)
      })
    }

    // Destination planet comes into view near Contact.
    if (planet.current) {
      planet.current.rotation.y += delta * 0.12
    }
  })

  return (
    <>
      {/* Astronaut */}
      <group
        ref={astronaut}
        position={[2.1, -0.1, 0]}
        scale={3}
      >
        <Astronaut />
      </group>

      {/* Asteroid field */}
      <group ref={asteroidGroup}>
        {asteroids.map((rock, i) => (
          <mesh
            key={i}
            position={rock.position}
            rotation={rock.rotation}
            scale={rock.scale}
          >
            <dodecahedronGeometry args={[1, 1]} />
            <meshStandardMaterial
              color={i % 3 === 0 ? '#6e789b' : '#343d5d'}
              roughness={0.9}
              metalness={0.25}
            />
          </mesh>
        ))}
      </group>

      {/* Small satellite-like structure */}
      <group position={[-4, 1.5, -24]}>
        <mesh>
          <sphereGeometry args={[0.45, 24, 24]} />
          <meshStandardMaterial
            color="#9aaacb"
            metalness={0.8}
            roughness={0.3}
          />
        </mesh>

        <mesh position={[-1.1, 0, 0]}>
          <boxGeometry args={[1.6, 0.65, 0.05]} />
          <meshStandardMaterial
            color="#4165a0"
            metalness={0.6}
            roughness={0.3}
          />
        </mesh>

        <mesh position={[1.1, 0, 0]}>
          <boxGeometry args={[1.6, 0.65, 0.05]} />
          <meshStandardMaterial
            color="#4165a0"
            metalness={0.6}
            roughness={0.3}
          />
        </mesh>
      </group>

      {/* Destination planet */}
      <group ref={planet} position={[0, -3, -72]}>
        <mesh>
          <sphereGeometry args={[5, 64, 64]} />
          <meshStandardMaterial
            color="#274c83"
            roughness={0.85}
            metalness={0.1}
          />
        </mesh>

        <mesh scale={1.025}>
          <sphereGeometry args={[5, 48, 48]} />
          <meshBasicMaterial
            color="#4b9aff"
            transparent
            opacity={0.1}
            side={THREE.BackSide}
          />
        </mesh>

        <pointLight
          position={[4, 4, 5]}
          intensity={35}
          color="#8ccfff"
        />
      </group>
    </>
  )
}

function UniverseScene() {
  return (
    <div className="universe-scene">
      <Canvas
        camera={{ position: [0, 1, 7], fov: 48, near: 0.1, far: 150 }}
        gl={{ alpha: true, antialias: true }}
        dpr={[1, 1.5]}
      >
        <ambientLight intensity={1.1} />

        <directionalLight
          position={[5, 6, 5]}
          intensity={2}
        />

        <pointLight
          position={[-5, 2, -15]}
          intensity={18}
          color="#526fff"
        />

        <Suspense fallback={null}>
          <Environment preset="city" />
          <SpaceJourney />
        </Suspense>
      </Canvas>
    </div>
  )
}

useGLTF.preload('/models/astronaut.glb')

export default UniverseScene
