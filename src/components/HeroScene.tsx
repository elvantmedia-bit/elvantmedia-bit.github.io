import { ContactShadows, Float } from '@react-three/drei'
import { Canvas, useFrame, useThree } from '@react-three/fiber'
import { useEffect, useMemo, useRef, useState } from 'react'
import * as THREE from 'three'
import { usePrefersReducedMotion } from '../hooks/usePrefersReducedMotion'

function useCeramic(color: string, roughness = 0.26) {
  return useMemo(
    () =>
      new THREE.MeshPhysicalMaterial({
        color,
        roughness,
        metalness: 0.08,
        clearcoat: 0.85,
        clearcoatRoughness: 0.18,
        sheen: 0.28,
        sheenColor: new THREE.Color('#f7f1e6'),
      }),
    [color, roughness],
  )
}

function Pavilion({ reduced }: { reduced: boolean }) {
  const group = useRef<THREE.Group>(null)
  const { pointer } = useThree()
  const stone = useCeramic('#e4d8c8', 0.32)
  const sage = useCeramic('#8fa58a', 0.24)
  const clay = useCeramic('#c77f68', 0.22)
  const cream = useCeramic('#f4ece1', 0.3)
  const ink = useCeramic('#2a2622', 0.38)

  useFrame((_, delta) => {
    if (!group.current) return
    const targetX = reduced ? 0.06 : pointer.y * 0.14
    const targetY = reduced ? -0.12 : pointer.x * 0.24 - 0.08
    group.current.rotation.x = THREE.MathUtils.damp(group.current.rotation.x, targetX, 3.2, delta)
    group.current.rotation.y = THREE.MathUtils.damp(group.current.rotation.y, targetY, 3.2, delta)
  })

  return (
    <group ref={group} position={[0.08, -0.08, 0]}>
      <mesh position={[0, -1.38, -0.35]} rotation={[-Math.PI / 2, 0, 0]} material={stone} receiveShadow>
        <cylinderGeometry args={[1.42, 1.52, 0.08, 56]} />
      </mesh>
      <Float speed={reduced ? 0 : 0.85} rotationIntensity={reduced ? 0 : 0.12} floatIntensity={reduced ? 0 : 0.28}>
        <mesh position={[-1.38, 0.28, -0.55]} rotation={[0.18, 0.55, 0.12]} material={sage} castShadow>
          <torusGeometry args={[0.92, 0.13, 28, 96, Math.PI * 1.22]} />
        </mesh>
      </Float>
      <Float speed={reduced ? 0 : 1.05} rotationIntensity={reduced ? 0 : 0.2} floatIntensity={reduced ? 0 : 0.38}>
        <mesh position={[1.42, 0.62, -0.15]} rotation={[0.92, -0.38, 0.28]} material={clay} castShadow>
          <torusGeometry args={[0.58, 0.1, 24, 84]} />
        </mesh>
      </Float>
      <Float speed={reduced ? 0 : 0.92} rotationIntensity={reduced ? 0 : 0.16} floatIntensity={reduced ? 0 : 0.26}>
        <mesh position={[1.22, -0.68, -0.85]} rotation={[1.2, 0.2, -0.3]} material={cream} castShadow>
          <torusGeometry args={[0.38, 0.07, 18, 56]} />
        </mesh>
      </Float>
      <Float speed={reduced ? 0 : 1.12} floatIntensity={reduced ? 0 : 0.42}>
        <mesh position={[-1.48, -0.72, 0.15]} material={clay} castShadow>
          <sphereGeometry args={[0.16, 32, 32]} />
        </mesh>
      </Float>
      <Float speed={reduced ? 0 : 0.98} floatIntensity={reduced ? 0 : 0.34}>
        <mesh position={[1.58, -0.38, 0.22]} material={sage} castShadow>
          <sphereGeometry args={[0.13, 32, 32]} />
        </mesh>
      </Float>
      <Float speed={reduced ? 0 : 0.76} rotationIntensity={reduced ? 0 : 0.1} floatIntensity={reduced ? 0 : 0.2}>
        <mesh position={[-0.08, 1.12, -1.15]} rotation={[0.2, 0.4, 0.1]} material={ink} castShadow>
          <boxGeometry args={[0.62, 0.07, 0.07]} />
        </mesh>
      </Float>
      <ContactShadows position={[0, -1.48, 0]} opacity={0.26} scale={8.4} blur={2.5} far={3.4} />
    </group>
  )
}

function StudioLights() {
  return (
    <>
      <ambientLight intensity={0.62} color="#f7f1e6" />
      <hemisphereLight args={['#fff8ee', '#8fa58a', 0.5]} />
      <directionalLight position={[4.2, 5.4, 3.1]} intensity={1.55} color="#fff4e4" castShadow />
      <directionalLight position={[-3.4, 1.2, 2.1]} intensity={0.48} color="#e8cfc4" />
      <pointLight position={[1.1, -1.4, 2.5]} intensity={0.55} color="#c77f68" />
    </>
  )
}

export function HeroScene() {
  const reduced = usePrefersReducedMotion()
  const host = useRef<HTMLDivElement>(null)
  const [visible, setVisible] = useState(true)
  const [compact, setCompact] = useState(false)

  useEffect(() => {
    const node = host.current
    if (!node) return

    const observer = new IntersectionObserver(([entry]) => {
      setVisible(Boolean(entry?.isIntersecting))
    })
    observer.observe(node)

    const media = window.matchMedia('(max-width: 759px)')
    const update = () => setCompact(media.matches)
    update()
    media.addEventListener('change', update)

    return () => {
      observer.disconnect()
      media.removeEventListener('change', update)
    }
  }, [])

  return (
    <div ref={host} className="hero-canvas" aria-hidden="true">
      <Canvas
        shadows
        camera={{ position: [0, 0.08, compact ? 8.2 : 7.15], fov: compact ? 38 : 36 }}
        dpr={compact ? [1, 1.2] : [1, 1.55]}
        gl={{ antialias: true, alpha: true, powerPreference: 'high-performance' }}
        frameloop={visible ? (reduced ? 'demand' : 'always') : 'never'}
      >
        <StudioLights />
        <Pavilion reduced={reduced} />
      </Canvas>
    </div>
  )
}
