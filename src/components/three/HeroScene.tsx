import { useMemo, useRef } from 'react'
import { Canvas, useFrame, useThree } from '@react-three/fiber'
import * as THREE from 'three'
import { readAccentRgb } from '@/hooks/useAccent'


function accentColor(which: 1 | 2 | 3) {
  const [r, g, b] = readAccentRgb(which)
  return new THREE.Color(r / 255, g / 255, b / 255)
}



function Starfield({ count = 2600 }: { count?: number }) {
  const ref = useRef<any>(null)

  const { positions, sizes } = useMemo(() => {
    const positions = new Float32Array(count * 3)
    const sizes = new Float32Array(count)
    for (let i = 0; i < count; i++) {
      
      const radius = 12 + Math.random() * 26
      const theta = Math.random() * Math.PI * 2
      const phi = Math.acos(2 * Math.random() - 1)
      positions[i * 3] = radius * Math.sin(phi) * Math.cos(theta)
      positions[i * 3 + 1] = radius * Math.sin(phi) * Math.sin(theta)
      positions[i * 3 + 2] = radius * Math.cos(phi)
      sizes[i] = Math.random() * 0.055 + 0.012
    }
    return { positions, sizes }
  }, [count])

  useFrame((_, delta) => {
    if (!ref.current) return
    ref.current.rotation.y += delta * 0.014
    ref.current.rotation.x += delta * 0.005
  })

  return (
    <points ref={ref}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" args={[positions, 3]} />
        <bufferAttribute attach="attributes-size" args={[sizes, 1]} />
      </bufferGeometry>
      <pointsMaterial
        size={0.055}
        sizeAttenuation
        transparent
        opacity={0.75}
        color="#ffffff"
        depthWrite={false}
        blending={THREE.AdditiveBlending}
      />
    </points>
  )
}



function AccentParticles({ count = 420 }: { count?: number }) {
  const ref = useRef<any>(null)
  const color = useMemo(() => accentColor(3), [])

  const positions = useMemo(() => {
    const arr = new Float32Array(count * 3)
    for (let i = 0; i < count; i++) {
      arr[i * 3] = (Math.random() - 0.5) * 22
      arr[i * 3 + 1] = (Math.random() - 0.5) * 14
      arr[i * 3 + 2] = (Math.random() - 0.5) * 16
    }
    return arr
  }, [count])

  useFrame((state) => {
    if (!ref.current) return
    const t = state.clock.elapsedTime
    ref.current.rotation.y = t * 0.045
    
    ref.current.position.y = Math.sin(t * 0.4) * 0.35
  })

  return (
    <points ref={ref}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" args={[positions, 3]} />
      </bufferGeometry>
      <pointsMaterial
        size={0.075}
        sizeAttenuation
        transparent
        opacity={0.85}
        color={color}
        depthWrite={false}
        blending={THREE.AdditiveBlending}
      />
    </points>
  )
}



function HoloGlobe() {
  const group = useRef<any>(null)
  const inner = useRef<any>(null)
  const c1 = useMemo(() => accentColor(1), [])
  const c3 = useMemo(() => accentColor(3), [])

  useFrame((state, delta) => {
    if (group.current) {
      group.current.rotation.y += delta * 0.09
      group.current.rotation.z = Math.sin(state.clock.elapsedTime * 0.22) * 0.09
    }
    if (inner.current) {
      inner.current.rotation.x -= delta * 0.16
      inner.current.rotation.y -= delta * 0.11
    }
  })

  return (
    <group ref={group} position={[0, 0, -3]}>
      <mesh>
        <icosahedronGeometry args={[4.4, 3]} />
        <meshBasicMaterial color={c1} wireframe transparent opacity={0.075} />
      </mesh>
      <mesh ref={inner}>
        <icosahedronGeometry args={[3.1, 1]} />
        <meshBasicMaterial color={c3} wireframe transparent opacity={0.13} />
      </mesh>
      {}
      <mesh rotation={[Math.PI / 2, 0, 0]}>
        <torusGeometry args={[5.2, 0.008, 8, 160]} />
        <meshBasicMaterial color={c3} transparent opacity={0.35} />
      </mesh>
      <mesh rotation={[Math.PI / 2.4, 0.4, 0]}>
        <torusGeometry args={[6.1, 0.005, 8, 160]} />
        <meshBasicMaterial color={c1} transparent opacity={0.25} />
      </mesh>
    </group>
  )
}



const SHAPES: Array<{ pos: [number, number, number]; scale: number; kind: 'box' | 'octa' | 'tetra' | 'torus' }> = [
  { pos: [-6.2, 2.4, -1], scale: 0.55, kind: 'octa' },
  { pos: [6.4, -1.8, -2], scale: 0.7, kind: 'box' },
  { pos: [-5.1, -2.9, 0.5], scale: 0.45, kind: 'tetra' },
  { pos: [5.6, 3.1, -1.5], scale: 0.4, kind: 'torus' },
  { pos: [-7.4, -0.4, -3], scale: 0.62, kind: 'box' },
  { pos: [7.2, 1.2, -3.4], scale: 0.5, kind: 'octa' },
]

function FloatingShape({
  pos,
  scale,
  kind,
  seed,
}: {
  pos: [number, number, number]
  scale: number
  kind: 'box' | 'octa' | 'tetra' | 'torus'
  seed: number
}) {
  const ref = useRef<any>(null)
  const color = useMemo(() => (seed % 2 === 0 ? accentColor(1) : accentColor(3)), [seed])

  useFrame((state, delta) => {
    const mesh = ref.current
    if (!mesh) return
    const t = state.clock.elapsedTime + seed * 1.7
    mesh.position.y = pos[1] + Math.sin(t * 0.55) * 0.42
    mesh.position.x = pos[0] + Math.cos(t * 0.35) * 0.22
    mesh.rotation.x += delta * 0.22
    mesh.rotation.y += delta * 0.3
  })

  return (
    <mesh ref={ref} position={pos} scale={scale}>
      {kind === 'box' && <boxGeometry args={[1, 1, 1]} />}
      {kind === 'octa' && <octahedronGeometry args={[1, 0]} />}
      {kind === 'tetra' && <tetrahedronGeometry args={[1, 0]} />}
      {kind === 'torus' && <torusGeometry args={[0.8, 0.22, 12, 40]} />}
      <meshStandardMaterial
        color={color}
        wireframe
        transparent
        opacity={0.5}
        emissive={color}
        emissiveIntensity={0.6}
      />
    </mesh>
  )
}



function CameraRig() {
  const { camera, pointer } = useThree()
  const target = useRef(new THREE.Vector3())

  useFrame(() => {
    
    target.current.set(pointer.x * 1.35, pointer.y * 0.85, camera.position.z)
    camera.position.lerp(target.current, 0.035)
    camera.lookAt(0, 0, -2)
  })

  return null
}


function MouseLight() {
  const ref = useRef<any>(null)
  const { pointer, viewport } = useThree()
  const color = useMemo(() => accentColor(1), [])

  useFrame(() => {
    if (!ref.current) return
    ref.current.position.x += (pointer.x * viewport.width * 0.5 - ref.current.position.x) * 0.08
    ref.current.position.y += (pointer.y * viewport.height * 0.5 - ref.current.position.y) * 0.08
  })

  return <pointLight ref={ref} position={[0, 0, 4]} intensity={38} distance={22} color={color} />
}



export default function HeroScene() {
  return (
    <Canvas
      aria-hidden
      className="pointer-events-none"
      camera={{ position: [0, 0, 11], fov: 58 }}
      dpr={[1, 1.75]}
      gl={{ antialias: true, alpha: true, powerPreference: 'high-performance' }}
      
      
      frameloop="always"
    >
      <ambientLight intensity={0.35} />
      <MouseLight />
      <pointLight position={[-10, 6, 6]} intensity={16} distance={30} color="#d0f1d8" />

      <Starfield />
      <AccentParticles />
      <HoloGlobe />
      {SHAPES.map((s, i) => (
        <FloatingShape key={i} {...s} seed={i} />
      ))}

      <CameraRig />
      <fog attach="fog" args={['#050505', 14, 38]} />
    </Canvas>
  )
}
