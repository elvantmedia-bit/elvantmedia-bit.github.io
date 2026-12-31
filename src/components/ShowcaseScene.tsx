import { Canvas, useFrame, useThree } from '@react-three/fiber'
import { useEffect, useRef, useState } from 'react'
import * as THREE from 'three'
import { usePrefersReducedMotion } from '../hooks/usePrefersReducedMotion'

function Orbitals({ reduced }: { reduced: boolean }) {
  const group = useRef<THREE.Group>(null)
  const { pointer } = useThree()

  useFrame((state, delta) => {
    if (!group.current) return
    const t = state.clock.elapsedTime
    group.current.rotation.y = THREE.MathUtils.damp(
      group.current.rotation.y,
      reduced ? 0.2 : pointer.x * 0.25 + Math.sin(t * 0.15) * 0.08,
      2.6,
      delta,
    )
    group.current.rotation.x = THREE.MathUtils.damp(
      group.current.rotation.x,
      reduced ? 0.05 : pointer.y * 0.12,
      2.6,
      delta,
    )
  })

  return (
    <group ref={group}>
      <mesh position={[-3.15, 0.28, -0.2]} rotation={[0.35, 0.7, 0.1]}>
        <torusGeometry args={[0.82, 0.11, 20, 72]} />
        <meshPhysicalMaterial color="#8fa58a" roughness={0.28} clearcoat={0.6} />
      </mesh>
      <mesh position={[3.2, 0.12, -0.15]} rotation={[0.9, -0.45, 0.2]}>
        <torusGeometry args={[0.7, 0.1, 20, 72]} />
        <meshPhysicalMaterial color="#c77f68" roughness={0.3} clearcoat={0.55} />
      </mesh>
      <mesh position={[2.85, 1.18, -0.35]}>
        <sphereGeometry args={[0.18, 28, 28]} />
        <meshPhysicalMaterial color="#efe6d8" roughness={0.25} clearcoat={0.7} />
      </mesh>
      <mesh position={[-2.9, -1.15, 0]}>
        <sphereGeometry args={[0.16, 28, 28]} />
        <meshPhysicalMaterial color="#c77f68" roughness={0.26} clearcoat={0.65} />
      </mesh>
    </group>
  )
}

export function ShowcaseScene() {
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

  if (compact) return null

  return (
    <div ref={host} className="experience-canvas" aria-hidden="true">
      <Canvas
        camera={{ position: [0, 0, 7.6], fov: 40 }}
        dpr={[1, 1.4]}
        gl={{ antialias: true, alpha: true }}
        frameloop={visible ? (reduced ? 'demand' : 'always') : 'never'}
      >
        <ambientLight intensity={0.8} />
        <directionalLight position={[3, 4, 2]} intensity={1.1} />
        <Orbitals reduced={reduced} />
      </Canvas>
    </div>
  )
}
