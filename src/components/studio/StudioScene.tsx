import { Float } from '@react-three/drei'
import { Canvas, useFrame, useThree } from '@react-three/fiber'
import { useMemo, useRef } from 'react'
import * as THREE from 'three'
import type { StudioTheme } from '../PhonePreview'
import type { FeedMode } from '../../data/studioDemo'
import { usePrefersReducedMotion } from '../../hooks/usePrefersReducedMotion'

const THEME_LIGHTS: Record<
  StudioTheme,
  { ambient: string; hemiSky: string; hemiGround: string; key: string; fill: string; accent: string; shapes: [string, string, string] }
> = {
  reformer: {
    ambient: '#f7f1e6',
    hemiSky: '#fff8ee',
    hemiGround: '#c7d2c1',
    key: '#fff4e4',
    fill: '#e8cfc4',
    accent: '#c77f68',
    shapes: ['#c7d2c1', '#c77f68', '#f3eadc'],
  },
  botanical: {
    ambient: '#f3f6ef',
    hemiSky: '#f7faf4',
    hemiGround: '#8fa58a',
    key: '#f4f7ee',
    fill: '#c9d7c4',
    accent: '#6f8a6c',
    shapes: ['#8fa58a', '#c9d7c4', '#e7efe2'],
  },
  loft: {
    ambient: '#f6f4f0',
    hemiSky: '#fbfaf7',
    hemiGround: '#d9d4cc',
    key: '#ffffff',
    fill: '#e6e1d8',
    accent: '#5c5852',
    shapes: ['#d9d4cc', '#f7f5f1', '#cfc8be'],
  },
}

function useCeramic(color: string, roughness = 0.28) {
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

function PointerRig({
  reduced,
  theme,
  mode,
}: {
  reduced: boolean
  theme: StudioTheme
  mode: FeedMode
}) {
  const group = useRef<THREE.Group>(null)
  const { pointer } = useThree()
  const palette = THEME_LIGHTS[theme]
  const muted = mode === 'before'

  useFrame((_, delta) => {
    if (!group.current) return
    const targetX = reduced ? 0.06 : pointer.y * 0.18
    const targetY = reduced ? -0.12 : pointer.x * 0.28 - 0.08
    group.current.rotation.x = THREE.MathUtils.damp(group.current.rotation.x, targetX, 3.2, delta)
    group.current.rotation.y = THREE.MathUtils.damp(group.current.rotation.y, targetY, 3.2, delta)
  })

  const torusA = useCeramic(muted ? '#cfc8be' : palette.shapes[0])
  const torusB = useCeramic(muted ? '#b7b1a8' : palette.shapes[1])
  const torusC = useCeramic(muted ? '#e4dfd6' : palette.shapes[2])
  const orb = useCeramic(muted ? '#d8d2c8' : palette.accent, 0.22)

  return (
    <group ref={group}>
      <Float speed={reduced ? 0 : 1.1} rotationIntensity={reduced ? 0 : 0.22} floatIntensity={reduced ? 0 : 0.5}>
        <mesh position={[-2.4, 0.7, -1.1]} rotation={[1.1, 0.3, 0.2]} material={torusA}>
          <torusGeometry args={[1.35, 0.16, 28, 72]} />
        </mesh>
      </Float>
      <Float speed={reduced ? 0 : 1.3} rotationIntensity={reduced ? 0 : 0.28} floatIntensity={reduced ? 0 : 0.65}>
        <mesh position={[2.5, 1.05, -0.4]} rotation={[0.7, -0.45, 0.4]} material={torusB}>
          <torusGeometry args={[0.82, 0.12, 24, 64]} />
        </mesh>
      </Float>
      <Float speed={reduced ? 0 : 0.9} rotationIntensity={reduced ? 0 : 0.16} floatIntensity={reduced ? 0 : 0.4}>
        <mesh position={[0.2, -1.7, -0.8]} rotation={[1.35, 0.15, -0.25]} material={torusC}>
          <torusGeometry args={[1.05, 0.11, 24, 64]} />
        </mesh>
      </Float>
      <Float speed={reduced ? 0 : 1.2} floatIntensity={reduced ? 0 : 0.7}>
        <mesh position={[-2.6, -1.2, 0.2]} scale={0.28} material={orb}>
          <sphereGeometry args={[1, 32, 32]} />
        </mesh>
      </Float>
      <Float speed={reduced ? 0 : 1.15} floatIntensity={reduced ? 0 : 0.55}>
        <mesh position={[2.7, -0.9, 0.3]} scale={0.18} material={torusA}>
          <sphereGeometry args={[1, 32, 32]} />
        </mesh>
      </Float>
    </group>
  )
}

function StudioLights({ theme, mode }: { theme: StudioTheme; mode: FeedMode }) {
  const palette = THEME_LIGHTS[theme]
  const dim = mode === 'before' ? 0.72 : 1
  return (
    <>
      <ambientLight intensity={0.78 * dim} color={palette.ambient} />
      <hemisphereLight args={[palette.hemiSky, palette.hemiGround, 0.55 * dim]} />
      <directionalLight position={[4.4, 5.2, 3.2]} intensity={1.35 * dim} color={palette.key} />
      <directionalLight position={[-3.6, 1.4, 2.2]} intensity={0.4 * dim} color={palette.fill} />
      <pointLight position={[1.2, -1.5, 2.6]} intensity={0.48 * dim} color={palette.accent} />
    </>
  )
}

export function StudioScene({ theme, mode }: { theme: StudioTheme; mode: FeedMode }) {
  const reduced = usePrefersReducedMotion()
  const compact = typeof window !== 'undefined' && window.matchMedia('(max-width: 759px)').matches

  return (
    <div className="studio-canvas" aria-hidden="true">
      <Canvas
        camera={{ position: [0, 0.15, compact ? 8.2 : 7.1], fov: 38 }}
        dpr={compact ? [1, 1.2] : [1, 1.55]}
        gl={{ antialias: true, alpha: true, powerPreference: 'high-performance' }}
        frameloop={reduced ? 'demand' : 'always'}
      >
        <StudioLights theme={theme} mode={mode} />
        <PointerRig reduced={reduced} theme={theme} mode={mode} />
      </Canvas>
    </div>
  )
}
