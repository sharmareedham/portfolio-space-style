
import { Suspense } from 'react'
import { Canvas } from '@react-three/fiber'
import {
  OrbitControls,
  useGLTF,
  Center,
  Bounds,
  Environment
} from '@react-three/drei'

function AstronautModel() {
  const { scene, animations } = useGLTF('/models/astronaut.glb')

console.log('Astronaut animations:', animations)

  return (
    <Center>
      <primitive object={scene} />
    </Center>
  )
}

function ModelPreview() {
  return (
    <div style={{
      width: '100%',
      height: '100vh',
      background: '#050714'
    }}>
      <Canvas camera={{ position: [0, 1, 5], fov: 40 }}>
        <ambientLight intensity={1.5} />
        <directionalLight
          position={[5, 5, 5]}
          intensity={2}
        />

        <Suspense fallback={null}>
          <Environment preset="city" />
          <Bounds fit clip observe margin={1.3}>
            <AstronautModel />
          </Bounds>
        </Suspense>

        <OrbitControls
          makeDefault
          enableZoom
          enablePan={false}
        />
      </Canvas>
    </div>
  )
}

export default ModelPreview
