import { Canvas, useFrame, useThree } from '@react-three/fiber'
import { useEffect, useMemo, useRef, useState, type MutableRefObject } from 'react'
import * as THREE from 'three'

type HeroSceneProps = {
  progressRef: MutableRefObject<number>
  onReady?: () => void
}

function useStudioMaterials() {
  return useMemo(() => {
    const wood = new THREE.MeshStandardMaterial({ color: '#c9a36e', roughness: 0.58, metalness: 0.04 })
    const woodDark = new THREE.MeshStandardMaterial({ color: '#8a623c', roughness: 0.55, metalness: 0.05 })
    const plaster = new THREE.MeshStandardMaterial({ color: '#f0e6d6', roughness: 0.88, metalness: 0 })
    const plasterWarm = new THREE.MeshStandardMaterial({ color: '#e6d3bc', roughness: 0.84, metalness: 0 })
    const cream = new THREE.MeshStandardMaterial({ color: '#f7f0e4', roughness: 0.68, metalness: 0.02 })
    const carriage = new THREE.MeshStandardMaterial({ color: '#2a2622', roughness: 0.46, metalness: 0.08 })
    const metal = new THREE.MeshStandardMaterial({ color: '#c2bbb0', roughness: 0.28, metalness: 0.62 })
    const clay = new THREE.MeshStandardMaterial({ color: '#c77f68', roughness: 0.52, metalness: 0.04 })
    const sage = new THREE.MeshStandardMaterial({ color: '#7d9176', roughness: 0.72, metalness: 0 })
    const leaf = new THREE.MeshStandardMaterial({ color: '#5f765c', roughness: 0.8, metalness: 0 })
    const screen = new THREE.MeshStandardMaterial({
      color: '#1a1714',
      roughness: 0.35,
      metalness: 0.18,
      emissive: '#2a241e',
      emissiveIntensity: 0.2,
    })
    const glass = new THREE.MeshStandardMaterial({
      color: '#e8b56a',
      roughness: 0.16,
      metalness: 0.04,
      emissive: '#d4924a',
      emissiveIntensity: 0.72,
      transparent: true,
      opacity: 0.78,
    })
    const beam = new THREE.MeshStandardMaterial({ color: '#d7c2a4', roughness: 0.7, metalness: 0 })
    return { wood, woodDark, plaster, plasterWarm, cream, carriage, metal, clay, sage, leaf, screen, glass, beam }
  }, [])
}

function Reformer({
  position,
  rotation = 0,
  materials,
}: {
  position: [number, number, number]
  rotation?: number
  materials: ReturnType<typeof useStudioMaterials>
}) {
  return (
    <group position={position} rotation={[0, rotation, 0]}>
      <mesh position={[0, 0.18, 0]} material={materials.wood} castShadow>
        <boxGeometry args={[0.68, 0.1, 2.28]} />
      </mesh>
      <mesh position={[-0.3, 0.3, 0]} material={materials.metal}>
        <boxGeometry args={[0.045, 0.045, 2.16]} />
      </mesh>
      <mesh position={[0.3, 0.3, 0]} material={materials.metal}>
        <boxGeometry args={[0.045, 0.045, 2.16]} />
      </mesh>
      <mesh position={[0, 0.37, 0.08]} material={materials.carriage} castShadow>
        <boxGeometry args={[0.56, 0.09, 1.42]} />
      </mesh>
      <mesh position={[-0.16, 0.48, 0.58]} material={materials.carriage}>
        <boxGeometry args={[0.16, 0.12, 0.2]} />
      </mesh>
      <mesh position={[0.16, 0.48, 0.58]} material={materials.carriage}>
        <boxGeometry args={[0.16, 0.12, 0.2]} />
      </mesh>
      <mesh position={[0, 0.52, -0.98]} material={materials.woodDark}>
        <boxGeometry args={[0.62, 0.05, 0.05]} />
      </mesh>
      <mesh position={[-0.24, 0.42, -0.98]} material={materials.metal}>
        <cylinderGeometry args={[0.025, 0.025, 0.28, 10]} />
      </mesh>
      <mesh position={[0.24, 0.42, -0.98]} material={materials.metal}>
        <cylinderGeometry args={[0.025, 0.025, 0.28, 10]} />
      </mesh>
      {[
        [-0.24, 0.09, 0.98],
        [0.24, 0.09, 0.98],
        [-0.24, 0.09, -0.98],
        [0.24, 0.09, -0.98],
      ].map((leg) => (
        <mesh key={leg.join('-')} position={leg as [number, number, number]} material={materials.woodDark}>
          <boxGeometry args={[0.07, 0.18, 0.07]} />
        </mesh>
      ))}
    </group>
  )
}

function Plant({
  position,
  scale = 1,
  materials,
}: {
  position: [number, number, number]
  scale?: number
  materials: ReturnType<typeof useStudioMaterials>
}) {
  return (
    <group position={position} scale={scale}>
      <mesh position={[0, 0.2, 0]} material={materials.clay} castShadow>
        <cylinderGeometry args={[0.18, 0.14, 0.4, 18]} />
      </mesh>
      <mesh position={[0, 0.58, 0]} material={materials.leaf}>
        <sphereGeometry args={[0.26, 16, 16]} />
      </mesh>
      <mesh position={[0.16, 0.78, 0.05]} material={materials.sage}>
        <sphereGeometry args={[0.16, 14, 14]} />
      </mesh>
      <mesh position={[-0.14, 0.8, -0.06]} material={materials.leaf}>
        <sphereGeometry args={[0.15, 14, 14]} />
      </mesh>
      <mesh position={[0.02, 0.96, 0.02]} material={materials.sage}>
        <sphereGeometry args={[0.12, 12, 12]} />
      </mesh>
    </group>
  )
}

function Arch({
  position,
  materials,
}: {
  position: [number, number, number]
  materials: ReturnType<typeof useStudioMaterials>
}) {
  return (
    <group position={position}>
      <mesh position={[0, 1.78, -0.02]} material={materials.glass}>
        <circleGeometry args={[0.7, 36, 0, Math.PI]} />
      </mesh>
      <mesh position={[0, 1.02, -0.02]} material={materials.glass}>
        <planeGeometry args={[1.4, 1.52]} />
      </mesh>
      <mesh position={[0, 1.78, 0.04]} rotation={[Math.PI / 2, 0, 0]} material={materials.cream}>
        <torusGeometry args={[0.76, 0.08, 12, 36, Math.PI]} />
      </mesh>
      <mesh position={[-0.76, 0.88, 0.04]} material={materials.cream}>
        <boxGeometry args={[0.14, 1.78, 0.12]} />
      </mesh>
      <mesh position={[0.76, 0.88, 0.04]} material={materials.cream}>
        <boxGeometry args={[0.14, 1.78, 0.12]} />
      </mesh>
    </group>
  )
}

function StudioRoom({ materials }: { materials: ReturnType<typeof useStudioMaterials> }) {
  return (
    <group>
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0, 0]} material={materials.wood} receiveShadow>
        <planeGeometry args={[18, 16]} />
      </mesh>
      {[-3.2, -1.6, 0, 1.6, 3.2].map((x) => (
        <mesh key={x} rotation={[-Math.PI / 2, 0, 0]} position={[x, 0.005, 0]} material={materials.woodDark}>
          <planeGeometry args={[0.03, 16]} />
        </mesh>
      ))}

      <mesh position={[0, 2.25, -4.4]} material={materials.plaster}>
        <boxGeometry args={[13, 4.5, 0.2]} />
      </mesh>
      <mesh position={[-5.6, 2.25, 0.2]} material={materials.plasterWarm}>
        <boxGeometry args={[0.2, 4.5, 11]} />
      </mesh>
      <mesh position={[5.6, 2.25, 0.2]} material={materials.plaster}>
        <boxGeometry args={[0.2, 4.5, 11]} />
      </mesh>
      <mesh position={[0, 4.48, 0.2]} material={materials.cream}>
        <boxGeometry args={[13, 0.12, 11]} />
      </mesh>
      {[-2.4, 0, 2.4].map((x) => (
        <mesh key={x} position={[x, 4.28, 0.2]} material={materials.beam}>
          <boxGeometry args={[0.16, 0.18, 10.4]} />
        </mesh>
      ))}

      <mesh position={[-3.55, 1.85, -4.26]} material={materials.glass}>
        <planeGeometry args={[1.55, 2.5]} />
      </mesh>
      <mesh position={[-3.55, 3.14, -4.2]} material={materials.cream}>
        <boxGeometry args={[1.72, 0.08, 0.08]} />
      </mesh>
      <mesh position={[-4.36, 1.85, -4.2]} material={materials.cream}>
        <boxGeometry args={[0.08, 2.62, 0.08]} />
      </mesh>
      <mesh position={[-2.74, 1.85, -4.2]} material={materials.cream}>
        <boxGeometry args={[0.08, 2.62, 0.08]} />
      </mesh>

      <Arch position={[-0.95, 0, -4.26]} materials={materials} />
      <Arch position={[1.05, 0, -4.26]} materials={materials} />

      <mesh position={[3.35, 1.62, -4.18]} material={materials.cream}>
        <boxGeometry args={[2.42, 1.52, 0.06]} />
      </mesh>
      <mesh position={[3.35, 1.62, -4.12]} material={materials.screen}>
        <boxGeometry args={[2.22, 1.32, 0.05]} />
      </mesh>

      <Reformer position={[-1.7, 0, 0.55]} rotation={0.08} materials={materials} />
      <Reformer position={[0.05, 0, 0.28]} materials={materials} />
      <Reformer position={[1.8, 0, 0.02]} rotation={-0.06} materials={materials} />

      <Plant position={[-3.85, 0, -2.7]} materials={materials} />
      <Plant position={[4.35, 0, -3.05]} scale={1.15} materials={materials} />
      <Plant position={[-4.35, 0, 1.9]} scale={0.9} materials={materials} />

      <mesh position={[3.55, 0.3, 1.85]} material={materials.woodDark} castShadow>
        <boxGeometry args={[1.55, 0.12, 0.46]} />
      </mesh>
      <mesh position={[3.55, 0.15, 1.85]} material={materials.wood}>
        <boxGeometry args={[1.4, 0.18, 0.36]} />
      </mesh>
    </group>
  )
}

function CameraRig({ progressRef }: { progressRef: MutableRefObject<number> }) {
  const { camera, pointer } = useThree()
  const look = useRef(new THREE.Vector3(0.1, 1.2, -1.1))
  const startPos = useMemo(() => new THREE.Vector3(0.35, 1.48, 7.15), [])
  const endPos = useMemo(() => new THREE.Vector3(1.55, 1.42, 3.35), [])
  const startLook = useMemo(() => new THREE.Vector3(0.05, 1.22, -1.35), [])
  const endLook = useMemo(() => new THREE.Vector3(3.15, 1.55, -3.9), [])

  useFrame((_, delta) => {
    const progress = THREE.MathUtils.clamp(progressRef.current, 0, 1)
    const eased = progress * progress * (3 - 2 * progress)
    const targetPos = startPos.clone().lerp(endPos, eased)
    targetPos.x += pointer.x * 0.32
    targetPos.y += pointer.y * 0.14
    camera.position.x = THREE.MathUtils.damp(camera.position.x, targetPos.x, 3.2, delta)
    camera.position.y = THREE.MathUtils.damp(camera.position.y, targetPos.y, 3.2, delta)
    camera.position.z = THREE.MathUtils.damp(camera.position.z, targetPos.z, 3.2, delta)

    const targetLook = startLook.clone().lerp(endLook, eased)
    targetLook.x += pointer.x * 0.4
    targetLook.y += pointer.y * 0.2
    look.current.x = THREE.MathUtils.damp(look.current.x, targetLook.x, 3.4, delta)
    look.current.y = THREE.MathUtils.damp(look.current.y, targetLook.y, 3.4, delta)
    look.current.z = THREE.MathUtils.damp(look.current.z, targetLook.z, 3.4, delta)
    camera.lookAt(look.current)
  })

  return null
}

function CursorLight() {
  const light = useRef<THREE.PointLight>(null)
  const { pointer } = useThree()

  useFrame((_, delta) => {
    if (!light.current) return
    light.current.position.x = THREE.MathUtils.damp(light.current.position.x, pointer.x * 3.4, 4, delta)
    light.current.position.y = THREE.MathUtils.damp(light.current.position.y, 1.9 + pointer.y * 1.15, 4, delta)
  })

  return <pointLight ref={light} position={[0.2, 1.9, 2.6]} intensity={1.35} color="#f0c9a8" distance={10} />
}

export function HeroScene({ progressRef, onReady }: HeroSceneProps) {
  const host = useRef<HTMLDivElement>(null)
  const [visible, setVisible] = useState(true)
  const materials = useStudioMaterials()

  useEffect(() => {
    const node = host.current
    if (!node) return
    const observer = new IntersectionObserver(([entry]) => {
      setVisible(Boolean(entry?.isIntersecting))
    })
    observer.observe(node)
    return () => observer.disconnect()
  }, [])

  return (
    <div ref={host} className="hero-canvas" aria-hidden="true">
      <Canvas
        camera={{ position: [0.35, 1.48, 7.15], fov: 40 }}
        dpr={[1, 1.45]}
        gl={{ antialias: true, alpha: false, powerPreference: 'high-performance' }}
        frameloop={visible ? 'always' : 'never'}
        onCreated={() => onReady?.()}
      >
        <color attach="background" args={['#e7d8c4']} />
        <fog attach="fog" args={['#e7d8c4', 9.5, 18]} />
        <ambientLight intensity={0.5} color="#f7f0e4" />
        <hemisphereLight args={['#fff6e8', '#8fa58a', 0.52]} />
        <directionalLight position={[-4.6, 4.1, 1.6]} intensity={1.85} color="#ffe7c2" />
        <directionalLight position={[3.6, 2.4, 2.8]} intensity={0.38} color="#f3d2c4" />
        <CursorLight />
        <StudioRoom materials={materials} />
        <CameraRig progressRef={progressRef} />
      </Canvas>
    </div>
  )
}
