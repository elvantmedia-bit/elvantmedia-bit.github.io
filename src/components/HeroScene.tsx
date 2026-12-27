import { Float } from '@react-three/drei'
import { Canvas, useFrame, useThree } from '@react-three/fiber'
import { useEffect, useMemo, useRef, useState } from 'react'
import * as THREE from 'three'
import { usePrefersReducedMotion } from '../hooks/usePrefersReducedMotion'

type CeramicProps = {
  color: string
  roughness?: number
}

function useCeramicMaterial({ color, roughness = 0.28 }: CeramicProps) {
  return useMemo(
    () =>
      new THREE.MeshPhysicalMaterial({
        color,
        roughness,
        metalness: 0.04,
        clearcoat: 0.78,
        clearcoatRoughness: 0.2,
        sheen: 0.4,
        sheenColor: new THREE.Color('#f7f1e6'),
      }),
    [color, roughness],
  )
}

function CeramicTorus({
  color,
  args,
  position,
  rotation,
}: {
  color: string
  args: [number, number, number, number]
  position: [number, number, number]
  rotation: [number, number, number]
}) {
  const material = useCeramicMaterial({ color })
  return (
    <mesh position={position} rotation={rotation} material={material} castShadow>
      <torusGeometry args={args} />
    </mesh>
  )
}

function CeramicOrb({
  color,
  position,
  scale,
}: {
  color: string
  position: [number, number, number]
  scale: number
}) {
  const material = useCeramicMaterial({ color, roughness: 0.22 })
  return (
    <mesh position={position} scale={scale} material={material}>
      <sphereGeometry args={[1, 48, 48]} />
    </mesh>
  )
}

function CeramicArch() {
  const material = useCeramicMaterial({ color: '#efe6d8', roughness: 0.32 })
  return (
    <mesh position={[1.55, -0.15, -0.8]} rotation={[0.2, -0.5, 0.15]} material={material}>
      <torusGeometry args={[1.15, 0.13, 28, 80, Math.PI]} />
    </mesh>
  )
}

function PointerRig({ reduced }: { reduced: boolean }) {
  const group = useRef<THREE.Group>(null)
  const { pointer } = useThree()

  useFrame((_, delta) => {
    if (!group.current) return
    const targetX = reduced ? 0.08 : pointer.y * 0.16
    const targetY = reduced ? -0.18 : pointer.x * 0.26 - 0.12
    group.current.rotation.x = THREE.MathUtils.damp(group.current.rotation.x, targetX, 3.4, delta)
    group.current.rotation.y = THREE.MathUtils.damp(group.current.rotation.y, targetY, 3.4, delta)
  })

  return (
    <group ref={group}>
      <Float speed={reduced ? 0 : 1.15} rotationIntensity={reduced ? 0 : 0.25} floatIntensity={reduced ? 0 : 0.55}>
        <CeramicTorus
          color="#c7d2c1"
          args={[1.18, 0.16, 32, 80]}
          position={[-1.35, 0.55, -0.4]}
          rotation={[1.15, 0.35, 0.2]}
        />
      </Float>
      <Float speed={reduced ? 0 : 1.35} rotationIntensity={reduced ? 0 : 0.3} floatIntensity={reduced ? 0 : 0.7}>
        <CeramicTorus
          color="#c77f68"
          args={[0.72, 0.12, 28, 72]}
          position={[1.45, 0.95, 0.15]}
          rotation={[0.7, -0.4, 0.5]}
        />
      </Float>
      <Float speed={reduced ? 0 : 0.95} rotationIntensity={reduced ? 0 : 0.18} floatIntensity={reduced ? 0 : 0.45}>
        <CeramicTorus
          color="#f3eadc"
          args={[0.92, 0.1, 28, 72]}
          position={[0.15, -1.15, -0.2]}
          rotation={[1.4, 0.2, -0.3]}
        />
      </Float>
      <Float speed={reduced ? 0 : 1.05} rotationIntensity={reduced ? 0 : 0.2} floatIntensity={reduced ? 0 : 0.5}>
        <CeramicArch />
      </Float>
      <Float speed={reduced ? 0 : 1.4} floatIntensity={reduced ? 0 : 0.8}>
        <CeramicOrb color="#d7c2b4" position={[-1.7, -0.85, 0.35]} scale={0.22} />
      </Float>
      <Float speed={reduced ? 0 : 1.2} floatIntensity={reduced ? 0 : 0.65}>
        <CeramicOrb color="#c7d2c1" position={[1.85, -0.55, 0.5]} scale={0.16} />
      </Float>
    </group>
  )
}

function StudioLights() {
  return (
    <>
      <ambientLight intensity={0.78} color="#f7f1e6" />
      <hemisphereLight args={['#fff8ee', '#c7d2c1', 0.58]} />
      <directionalLight position={[4.4, 5.2, 3.2]} intensity={1.4} color="#fff4e4" />
      <directionalLight position={[-3.6, 1.4, 2.2]} intensity={0.42} color="#e8cfc4" />
      <pointLight position={[1.2, -1.5, 2.6]} intensity={0.5} color="#c77f68" />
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
        camera={{ position: [0, 0.1, compact ? 7.4 : 6.3], fov: 38 }}
        dpr={compact ? [1, 1.25] : [1, 1.6]}
        gl={{ antialias: true, alpha: true, powerPreference: 'high-performance' }}
        frameloop={visible ? (reduced ? 'demand' : 'always') : 'never'}
      >
        <StudioLights />
        <PointerRig reduced={reduced} />
      </Canvas>
    </div>
  )
}
