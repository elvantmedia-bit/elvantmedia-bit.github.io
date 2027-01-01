import { ContactShadows, useGLTF } from '@react-three/drei'
import { Canvas, useFrame, useLoader, useThree } from '@react-three/fiber'
import { Suspense, useEffect, useMemo, useRef, useState, type MutableRefObject } from 'react'
import * as THREE from 'three'
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js'

type HeroSceneProps = {
  progressRef: MutableRefObject<number>
  onReady?: () => void
}

const LAPTOP_URL = './models/laptop.glb'

function screenView(texture: THREE.Texture) {
  const image = texture.image as { width?: number; height?: number } | undefined
  const width = image?.width ?? 1440
  const height = image?.height ?? 5489
  return Math.min(1, width / (16 / 10) / height)
}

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

function PhotoDepth({ progressRef }: { progressRef: MutableRefObject<number> }) {
  const mesh = useRef<THREE.Mesh>(null)
  const material = useRef<THREE.ShaderMaterial>(null)
  const { pointer, size } = useThree()
  const aspect = size.width / Math.max(size.height, 1)
  const planeHeight = 7.6
  const planeWidth = Math.max(12.4, planeHeight * aspect * 1.22)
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
      <planeGeometry args={[planeWidth, planeHeight, 120, 80]} />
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
            vec2 px = vec2(0.0016, 0.0024);
            vec3 color = texture2D(uColor, uv).rgb * 0.28;
            color += texture2D(uColor, clamp(uv + vec2(px.x, 0.0), 0.001, 0.999)).rgb * 0.12;
            color += texture2D(uColor, clamp(uv - vec2(px.x, 0.0), 0.001, 0.999)).rgb * 0.12;
            color += texture2D(uColor, clamp(uv + vec2(0.0, px.y), 0.001, 0.999)).rgb * 0.12;
            color += texture2D(uColor, clamp(uv - vec2(0.0, px.y), 0.001, 0.999)).rgb * 0.12;
            color += texture2D(uColor, clamp(uv + px, 0.001, 0.999)).rgb * 0.06;
            color += texture2D(uColor, clamp(uv - px, 0.001, 0.999)).rgb * 0.06;
            color += texture2D(uColor, clamp(uv + vec2(px.x, -px.y), 0.001, 0.999)).rgb * 0.06;
            color += texture2D(uColor, clamp(uv + vec2(-px.x, px.y), 0.001, 0.999)).rgb * 0.06;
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
  const { scene } = useGLTF(LAPTOP_URL)
  const model = useMemo(() => {
    const cloned = scene.clone(true)
    cloned.traverse((object) => {
      const mesh = object as THREE.Mesh
      if (!mesh.isMesh) return
      mesh.castShadow = true
      mesh.receiveShadow = true
      const source = mesh.material as THREE.MeshStandardMaterial
      if (source?.isMeshStandardMaterial) {
        const material = source.clone()
        if (material.name === 'Keys') {
          material.color.set('#3c3935')
          material.roughness = 0.58
          material.metalness = 0.04
        }
        if (material.name === 'Well') {
          material.color.set('#2a2724')
          material.roughness = 0.62
        }
        if (material.name === 'Trackpad') {
          material.color.set('#c5bfb4')
          material.metalness = 0.28
          material.roughness = 0.42
        }
        if (material.name === 'Aluminium' || material.name === 'AluminiumEdge') {
          material.metalness = 0.86
          material.roughness = material.name === 'AluminiumEdge' ? 0.22 : 0.32
        }
        mesh.material = material
      }
      if (mesh.name === 'LaptopScreen') {
        texture.colorSpace = THREE.SRGBColorSpace
        texture.anisotropy = 8
        texture.minFilter = THREE.LinearFilter
        texture.magFilter = THREE.LinearFilter
        texture.wrapS = THREE.ClampToEdgeWrapping
        texture.wrapT = THREE.ClampToEdgeWrapping
        texture.flipY = false
        texture.repeat.set(1, screenView(texture))
        texture.offset.set(0, 0)
        texture.needsUpdate = true
        screenMap.current = texture
        mesh.material = new THREE.MeshBasicMaterial({
          map: texture,
          toneMapped: false,
        })
      }
      if (mesh.name === 'LaptopGlass' || mesh.name === 'LaptopGlare' || mesh.name === 'ShadowCatcher') {
        mesh.visible = mesh.name === 'LaptopGlare'
        const material = mesh.material as THREE.MeshPhysicalMaterial
        if (material) {
          material.transparent = true
          material.depthWrite = false
          material.opacity = mesh.name === 'LaptopGlare' ? 0.05 : 0
        }
      }
    })
    return cloned
  }, [scene, texture])

  useFrame((state, delta) => {
    if (!group.current) return
    const progress = progressRef.current
    const compact = state.size.width < 1180
    const narrow = state.size.width < 1280
    const mid = state.size.width < 1440
    const targetX = pointer.y * 0.04 + 0.12
    const targetY = pointer.x * 0.12 - 0.38
    const restX = compact ? 1.52 : narrow ? 1.68 : mid ? 1.86 : 1.68
    const restScale = compact ? 4.28 : narrow ? 4.28 : mid ? 5.55 : 7.05
    group.current.rotation.x = THREE.MathUtils.damp(group.current.rotation.x, targetX, 4.4, delta)
    group.current.rotation.y = THREE.MathUtils.damp(group.current.rotation.y, targetY, 4.4, delta)
    group.current.position.x = THREE.MathUtils.damp(group.current.position.x, restX, 3.4, delta)
    group.current.scale.setScalar(THREE.MathUtils.damp(group.current.scale.x, restScale, 3.4, delta))
    group.current.position.y = THREE.MathUtils.damp(
      group.current.position.y,
      -0.08 + Math.sin(state.clock.elapsedTime * 0.7) * 0.02 + Math.sin(progress * Math.PI) * 0.035,
      3.2,
      delta,
    )
    group.current.position.z = THREE.MathUtils.damp(group.current.position.z, 1.05 + progress * 0.08, 3.2, delta)

    if (screenMap.current) {
      const view = screenMap.current.repeat.y
      const next = (1 - view) * progress
      screenMap.current.offset.y = THREE.MathUtils.damp(screenMap.current.offset.y, next, 4.5, delta)
    }
  })

  return (
    <group ref={group} position={[1.68, -0.32, 0.82]} rotation={[0.1, -0.38, 0.01]} scale={7.05}>
      <primitive object={model} />
    </group>
  )
}

useGLTF.preload(LAPTOP_URL)

function LaptopShadow() {
  const { size } = useThree()
  const compact = size.width < 1180
  const narrow = size.width < 1280
  const x = compact ? 1.52 : narrow ? 1.68 : size.width < 1440 ? 1.86 : 1.68
  const scale = compact ? 4.2 : narrow ? 4.2 : size.width < 1440 ? 5.1 : 5.8
  return <ContactShadows position={[x, -1.08, 0.78]} opacity={0.42} scale={scale} blur={2.4} far={3.1} />
}

function CameraRig({ progressRef }: { progressRef: MutableRefObject<number> }) {
  const { camera, pointer } = useThree()

  useFrame((_, delta) => {
    const progress = progressRef.current
    const targetX = 0.08 + pointer.x * 0.12
    const targetY = 0.78 + pointer.y * 0.06 - progress * 0.04
    const targetZ = 6.45 - progress * 0.18
    camera.position.x = THREE.MathUtils.damp(camera.position.x, targetX, 3.1, delta)
    camera.position.y = THREE.MathUtils.damp(camera.position.y, targetY, 3.1, delta)
    camera.position.z = THREE.MathUtils.damp(camera.position.z, targetZ, 3.1, delta)
    camera.lookAt(0.7, -0.04, 0)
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
        camera={{ position: [0.08, 0.78, 6.55], fov: 30 }}
        dpr={[1, 2]}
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
        <LaptopShadow />
        <CameraRig progressRef={progressRef} />
      </Canvas>
    </div>
  )
}
