import { Environment, Lightformer } from '@react-three/drei'
import { useFrame } from '@react-three/fiber'
import { useMemo, useRef } from 'react'
import * as THREE from 'three'
import type { SceneProps } from '../Presence3D'
import { SceneCanvas, SPEED } from './common'

const TI = '#b8b7b2'

/** m6 · Titânio — mostrador de relógio em titânio escovado: aro, 60 índices e um ponteiro fino. */
function Dial({ state, reduced }: SceneProps) {
  const ring = useRef<THREE.Group>(null)
  const ticks = useRef<THREE.Group>(null)
  const hand = useRef<THREE.Group>(null)
  const tilt = useRef<THREE.Group>(null)
  const speed = useRef(1)
  const idx = useMemo(() => Array.from({ length: 60 }, (_, i) => i), [])
  useFrame(({ clock }, dt) => {
    speed.current += ((reduced ? 0 : SPEED[state]) - speed.current) * 0.04
    const s = speed.current
    if (hand.current) hand.current.rotation.z -= dt * 0.9 * s
    if (ticks.current) ticks.current.rotation.z += dt * 0.08 * s
    if (ring.current) ring.current.rotation.z -= dt * 0.03 * s
    if (tilt.current && !reduced) {
      const t = clock.elapsedTime
      tilt.current.rotation.x = -0.55 + Math.sin(t * 0.4) * 0.05
      tilt.current.rotation.y = 0.35 + Math.cos(t * 0.3) * 0.06
    }
  })
  const metal = { color: TI, metalness: 1, roughness: 0.32 }
  return (
    <group ref={tilt} rotation={[-0.55, 0.35, 0]}>
      <group ref={ring}>
        <mesh>
          <torusGeometry args={[1.32, 0.075, 48, 160]} />
          <meshPhysicalMaterial {...metal} clearcoat={0.4} clearcoatRoughness={0.3} />
        </mesh>
        <mesh>
          <torusGeometry args={[1.18, 0.012, 16, 160]} />
          <meshStandardMaterial {...metal} roughness={0.2} />
        </mesh>
      </group>
      <group ref={ticks}>
        {idx.map((i) => {
          const a = (i / 60) * Math.PI * 2
          const major = i % 5 === 0
          const r = major ? 1.02 : 1.06
          return (
            <mesh key={i} position={[Math.cos(a) * r, Math.sin(a) * r, 0]} rotation={[0, 0, a]}>
              <boxGeometry args={[major ? 0.16 : 0.07, major ? 0.018 : 0.008, 0.01]} />
              <meshStandardMaterial {...metal} color={major ? '#2b2d31' : TI} />
            </mesh>
          )
        })}
      </group>
      <group ref={hand}>
        <mesh position={[0, 0.42, 0.03]}>
          <boxGeometry args={[0.012, 0.95, 0.01]} />
          <meshStandardMaterial color="#c4642f" metalness={0.6} roughness={0.3} />
        </mesh>
      </group>
      <mesh position={[0, 0, 0.04]} rotation={[Math.PI / 2, 0, 0]}>
        <cylinderGeometry args={[0.05, 0.05, 0.04, 32]} />
        <meshStandardMaterial {...metal} roughness={0.15} />
      </mesh>
    </group>
  )
}

export default function TitaniumScene(props: SceneProps) {
  return (
    <SceneCanvas camera={{ position: [0, 0, 4.4], fov: 40 }}>
      <ambientLight intensity={0.4} />
      <Environment resolution={256}>
        <Lightformer form="rect" intensity={3} position={[0, 4, 2]} scale={[10, 1.5, 1]} color="#ffffff" />
        <Lightformer form="rect" intensity={1.5} position={[-4, -1, 1]} scale={[1.5, 8, 1]} color="#dfe3ee" />
        <Lightformer form="rect" intensity={1.2} position={[4, 0, -1]} scale={[1.5, 8, 1]} color="#f1e6d6" />
        <Lightformer form="rect" intensity={0.6} position={[0, -4, 0]} scale={[10, 1, 1]} color="#ffffff" />
      </Environment>
      <Dial {...props} />
    </SceneCanvas>
  )
}
