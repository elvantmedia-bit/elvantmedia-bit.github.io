import { ContactShadows, RoundedBox } from '@react-three/drei'
import { Canvas, useFrame, useLoader, useThree } from '@react-three/fiber'
import { Suspense, useEffect, useMemo, useRef, useState, type MutableRefObject } from 'react'
import * as THREE from 'three'
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js'

type HeroSceneProps = {
  progressRef: MutableRefObject<number>
  onReady?: () => void
}

const SCREEN_VIEW = Math.min(1, 1440 / (16 / 10) / 5610)

function StudioEnvironment() {
  const { gl, scene } = useThree()

  useEffect(() => {
    const pmrem = new THREE.PMREMGenerator(gl)
    const env = pmrem.fromScene(new RoomEnvironment(), 0.04).texture
    scene.environment = env
    scene.environmentIntensity = 0.85
    return () => {
      scene.environment = null
      env.dispose()
      pmrem.dispose()
    }
  }, [gl, scene])

  return null
}

function makeKeyboardTexture() {
  const canvas = document.createElement('canvas')
  canvas.width = 1024
  canvas.height = 640
  const ctx = canvas.getContext('2d')
  if (!ctx) return null

  ctx.fillStyle = '#1b1917'
  ctx.fillRect(0, 0, canvas.width, canvas.height)

  const cols = 14
  const rows = 5
  const gapX = 10
  const gapY = 10
  const padX = 36
  const padY = 28
  const keyW = (canvas.width - padX * 2 - gapX * (cols - 1)) / cols
  const keyH = (canvas.height - padY * 2 - gapY * (rows - 1) - 54) / rows

  for (let row = 0; row < rows; row += 1) {
    for (let col = 0; col < cols; col += 1) {
      const x = padX + col * (keyW + gapX)
      const y = padY + row * (keyH + gapY)
      const radius = 7
      ctx.fillStyle = row === 0 ? '#3a3530' : '#322e2a'
      ctx.beginPath()
      ctx.roundRect(x, y, keyW, keyH, radius)
      ctx.fill()
      ctx.fillStyle = 'rgba(255,255,255,0.035)'
      ctx.fillRect(x + 3, y + 2, keyW - 6, 2)
    }
  }

  const spaceY = padY + rows * (keyH + gapY)
  ctx.fillStyle = '#24211e'
  ctx.beginPath()
  ctx.roundRect(padX + keyW * 3, spaceY, keyW * 8 + gapX * 7, keyH * 0.92, 8)
  ctx.fill()

  const texture = new THREE.CanvasTexture(canvas)
  texture.colorSpace = THREE.SRGBColorSpace
  texture.anisotropy = 8
  return texture
}

function PhotoDepth({ progressRef }: { progressRef: MutableRefObject<number> }) {
  const mesh = useRef<THREE.Mesh>(null)
  const material = useRef<THREE.ShaderMaterial>(null)
  const { pointer } = useThree()
  const [colorMap, depthMap] = useLoader(THREE.TextureLoader, [
    './images/hero-studio.webp',
    './images/hero-depth.webp',
  ])

  const uniforms = useMemo(() => {
    colorMap.colorSpace = THREE.SRGBColorSpace
    colorMap.anisotropy = 8
    colorMap.minFilter = THREE.LinearFilter
    depthMap.minFilter = THREE.LinearFilter
    depthMap.magFilter = THREE.LinearFilter
    return {
      uColor: { value: colorMap },
      uDepth: { value: depthMap },
      uPointer: { value: new THREE.Vector2() },
      uProgress: { value: 0 },
    }
  }, [colorMap, depthMap])

  useFrame((_, delta) => {
    if (!mesh.current || !material.current) return
    const progress = progressRef.current
    material.current.uniforms.uPointer.value.x = THREE.MathUtils.damp(
      material.current.uniforms.uPointer.value.x,
      pointer.x,
      3.1,
      delta,
    )
    material.current.uniforms.uPointer.value.y = THREE.MathUtils.damp(
      material.current.uniforms.uPointer.value.y,
      pointer.y,
      3.1,
      delta,
    )
    material.current.uniforms.uProgress.value = THREE.MathUtils.damp(
      material.current.uniforms.uProgress.value,
      progress,
      3.1,
      delta,
    )
    mesh.current.position.x = THREE.MathUtils.damp(mesh.current.position.x, 0.18 + pointer.x * 0.06, 3.1, delta)
    mesh.current.position.y = THREE.MathUtils.damp(
      mesh.current.position.y,
      0.02 + pointer.y * 0.04 - progress * 0.08,
      3.1,
      delta,
    )
  })

  return (
    <mesh ref={mesh} position={[0.18, 0.02, -1.85]}>
      <planeGeometry args={[9.4, 6.27, 120, 80]} />
      <shaderMaterial
        ref={material}
        uniforms={uniforms}
        vertexShader={`
          uniform sampler2D uDepth;
          uniform vec2 uPointer;
          uniform float uProgress;
          varying vec2 vUv;
          varying float vDepth;
          void main() {
            vUv = uv;
            float depth = texture2D(uDepth, uv).r;
            vDepth = depth;
            vec3 pos = position;
            pos.z += depth * 0.22;
            pos.x += uPointer.x * depth * 0.045;
            pos.y += uPointer.y * depth * 0.03 - uProgress * depth * 0.04;
            gl_Position = projectionMatrix * modelViewMatrix * vec4(pos, 1.0);
          }
        `}
        fragmentShader={`
          uniform sampler2D uColor;
          uniform vec2 uPointer;
          varying vec2 vUv;
          varying float vDepth;
          void main() {
            vec2 uv = vUv + uPointer * (0.008 + vDepth * 0.01);
            uv = clamp(uv, 0.001, 0.999);
            vec3 color = texture2D(uColor, uv).rgb;
            color *= vec3(1.03, 0.99, 0.94);
            color = mix(color, color * vec3(1.04, 0.98, 0.92), 0.18);
            float vignette = smoothstep(1.15, 0.35, length(vUv - 0.5));
            color *= mix(0.9, 1.0, vignette);
            gl_FragColor = vec4(color, 1.0);
          }
        `}
      />
    </mesh>
  )
}

function Laptop({ progressRef }: { progressRef: MutableRefObject<number> }) {
  const group = useRef<THREE.Group>(null)
  const screenMap = useRef<THREE.Texture | null>(null)
  const { pointer } = useThree()
  const texture = useLoader(THREE.TextureLoader, './images/hero-screen.webp')
  const keyboard = useMemo(() => makeKeyboardTexture(), [])

  const aluminium = useMemo(
    () =>
      new THREE.MeshPhysicalMaterial({
        color: '#d5cdc2',
        metalness: 0.94,
        roughness: 0.2,
        clearcoat: 0.62,
        clearcoatRoughness: 0.16,
        reflectivity: 0.8,
        envMapIntensity: 1.15,
      }),
    [],
  )
  const darkAluminium = useMemo(
    () =>
      new THREE.MeshPhysicalMaterial({
        color: '#2c2825',
        metalness: 0.72,
        roughness: 0.26,
        clearcoat: 0.4,
        envMapIntensity: 0.9,
      }),
    [],
  )
  const glass = useMemo(
    () =>
      new THREE.MeshPhysicalMaterial({
        color: '#ffffff',
        metalness: 0,
        roughness: 0.04,
        transmission: 0.08,
        thickness: 0.02,
        transparent: true,
        opacity: 0.16,
        clearcoat: 1,
        clearcoatRoughness: 0.04,
        envMapIntensity: 1.4,
      }),
    [],
  )

  useMemo(() => {
    texture.colorSpace = THREE.SRGBColorSpace
    texture.anisotropy = 8
    texture.minFilter = THREE.LinearFilter
    texture.magFilter = THREE.LinearFilter
    texture.wrapS = THREE.ClampToEdgeWrapping
    texture.wrapT = THREE.ClampToEdgeWrapping
    texture.repeat.set(1, SCREEN_VIEW)
    texture.offset.set(0, 1 - SCREEN_VIEW)
    screenMap.current = texture
  }, [texture])

  useFrame((state, delta) => {
    if (!group.current) return
    const progress = progressRef.current
    const targetX = pointer.y * 0.08 - 0.03
    const targetY = pointer.x * 0.2 - 0.28
    group.current.rotation.x = THREE.MathUtils.damp(group.current.rotation.x, targetX, 4.4, delta)
    group.current.rotation.y = THREE.MathUtils.damp(group.current.rotation.y, targetY, 4.4, delta)
    group.current.position.y = THREE.MathUtils.damp(
      group.current.position.y,
      -0.42 + Math.sin(state.clock.elapsedTime * 0.7) * 0.025 + Math.sin(progress * Math.PI) * 0.04,
      3.2,
      delta,
    )
    group.current.position.z = THREE.MathUtils.damp(group.current.position.z, 0.72 + progress * 0.1, 3.2, delta)

    if (screenMap.current) {
      const view = screenMap.current.repeat.y
      const next = (1 - view) * (1 - progress)
      screenMap.current.offset.y = THREE.MathUtils.damp(screenMap.current.offset.y, next, 4.5, delta)
    }
  })

  return (
    <group ref={group} position={[1.88, -0.5, 0.58]} rotation={[-0.02, -0.18, 0]} scale={0.7}>
      <RoundedBox args={[3.08, 0.046, 2.12]} radius={0.05} smoothness={8} material={aluminium} castShadow />
      {keyboard ? (
        <mesh position={[0, 0.026, -0.08]} rotation={[-Math.PI / 2, 0, 0]}>
          <planeGeometry args={[2.62, 1.28]} />
          <meshStandardMaterial map={keyboard} roughness={0.58} metalness={0.12} />
        </mesh>
      ) : null}
      <RoundedBox
        args={[1.18, 0.008, 0.72]}
        radius={0.04}
        smoothness={4}
        position={[0, 0.026, 0.62]}
        material={darkAluminium}
      />

      <mesh position={[0, 0.01, -1.02]} rotation={[0, 0, Math.PI / 2]}>
        <cylinderGeometry args={[0.028, 0.028, 2.55, 24]} />
        <primitive object={darkAluminium} attach="material" />
      </mesh>

      <group position={[0, 0.02, -1.02]} rotation={[-0.3, 0, 0]}>
        <RoundedBox
          args={[3.08, 2.0, 0.034]}
          radius={0.05}
          smoothness={8}
          position={[0, 1.0, 0]}
          material={aluminium}
          castShadow
        />
        <mesh position={[0, 1.0, 0.02]} material={darkAluminium}>
          <planeGeometry args={[2.96, 1.88]} />
        </mesh>
        <mesh position={[0, 1.0, 0.022]}>
          <planeGeometry args={[2.86, 1.787]} />
          <meshBasicMaterial map={texture} toneMapped={false} />
        </mesh>
        <mesh position={[0, 1.0, 0.026]} material={glass}>
          <planeGeometry args={[2.86, 1.787]} />
        </mesh>
      </group>
    </group>
  )
}

function CameraRig({ progressRef }: { progressRef: MutableRefObject<number> }) {
  const { camera, pointer } = useThree()

  useFrame((_, delta) => {
    const progress = progressRef.current
    const targetX = 0.08 + pointer.x * 0.12
    const targetY = 0.06 + pointer.y * 0.07 - progress * 0.04
    const targetZ = 6.35 - progress * 0.18
    camera.position.x = THREE.MathUtils.damp(camera.position.x, targetX, 3.1, delta)
    camera.position.y = THREE.MathUtils.damp(camera.position.y, targetY, 3.1, delta)
    camera.position.z = THREE.MathUtils.damp(camera.position.z, targetZ, 3.1, delta)
    camera.lookAt(0.55, -0.06, 0)
  })

  return null
}

function SceneReady({ onReady }: { onReady?: () => void }) {
  useEffect(() => {
    onReady?.()
  }, [onReady])
  return null
}

export function HeroScene({ progressRef, onReady }: HeroSceneProps) {
  const host = useRef<HTMLDivElement>(null)
  const [visible, setVisible] = useState(true)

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
        camera={{ position: [0.08, 0.06, 6.35], fov: 30 }}
        dpr={[1, 1.5]}
        gl={{ antialias: true, alpha: false, powerPreference: 'high-performance' }}
        shadows
        frameloop={visible ? 'always' : 'never'}
      >
        <color attach="background" args={['#d9cbb8']} />
        <ambientLight intensity={0.38} color="#f6efe4" />
        <hemisphereLight args={['#fff7ec', '#8a7764', 0.42]} />
        <directionalLight
          position={[-3.2, 3.8, 2.8]}
          intensity={1.7}
          color="#ffe6c4"
          castShadow
          shadow-mapSize-width={1024}
          shadow-mapSize-height={1024}
        />
        <directionalLight position={[2.8, 1.6, 2.4]} intensity={0.48} color="#f3d5c6" />
        <StudioEnvironment />
        <Suspense fallback={null}>
          <PhotoDepth progressRef={progressRef} />
          <Laptop progressRef={progressRef} />
          <SceneReady onReady={onReady} />
        </Suspense>
        <ContactShadows position={[1.82, -1.16, 0.54]} opacity={0.28} scale={5.1} blur={2.8} far={2.4} />
        <CameraRig progressRef={progressRef} />
      </Canvas>
    </div>
  )
}
