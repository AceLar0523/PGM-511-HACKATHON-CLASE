/**
 * AvatarViewport3D.tsx
 *
 * Visor 3D del avatar.
 *
 * Librerías:
 *   Canvas         → contexto WebGL de Three.js
 *   OrbitControls  → arrastrar/rotar con mouse
 *   Float          → flotación suave del personaje
 *   Environment    → HDRI para reflejos ambientales
 *   ContactShadows → sombra proyectada en el suelo
 */

import { Suspense } from 'react'
import { Canvas } from '@react-three/fiber'
import { ContactShadows, Environment, Float, OrbitControls } from '@react-three/drei'
import { AvatarHead3D } from './AvatarHead3D'
import type { EyesType, MouthType, HairStyle } from './AvatarHead3D'

export type { EyesType, MouthType, HairStyle }

type AvatarViewport3DProps = {
  skinColor:  string
  hairColor:  string
  shirtColor: string
  eyeColor:   string
  eyesType:   EyesType
  mouthType:  MouthType
  hairStyle:  HairStyle
  hasBeard:   boolean
  autoRotate: boolean
}

export function AvatarViewport3D({
  skinColor,
  hairColor,
  shirtColor,
  eyeColor,
  eyesType,
  mouthType,
  hairStyle,
  hasBeard,
  autoRotate,
}: AvatarViewport3DProps) {
  return (
    <article className="viewport-card" aria-label="Visor 3D del avatar">
      <Canvas camera={{ position: [0, 0.3, 4.4], fov: 42 }} shadows>

        {/* Fondo suave */}
        <color attach="background" args={['#f5f0ea']} />

        {/* Iluminación */}
        <ambientLight intensity={0.65} />
        <directionalLight position={[2, 4, 3]}   intensity={1.3} castShadow shadow-mapSize={[1024, 1024]} />
        <directionalLight position={[-3, 2, -1]}  intensity={0.4} />
        <directionalLight position={[0, -1, -3]}  intensity={0.25} color="#ffd4a0" />

        <Environment preset="apartment" environmentIntensity={0.5} />

        {/* Personaje flotante */}
        <Suspense fallback={null}>
          <Float speed={1.2} rotationIntensity={0.25} floatIntensity={0.35}>
            <AvatarHead3D
              skinColor={skinColor}
              hairColor={hairColor}
              shirtColor={shirtColor}
              eyeColor={eyeColor}
              eyesType={eyesType}
              mouthType={mouthType}
              hairStyle={hairStyle}
              hasBeard={hasBeard}
            />
          </Float>
        </Suspense>

        {/* Sombra suave */}
        <ContactShadows
          position={[0, -2.1, 0]}
          opacity={0.32}
          scale={5}
          blur={2.2}
          far={3}
          color="#7a5a3a"
        />

        {/* Suelo circular */}
        <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -2.12, 0]} receiveShadow>
          <circleGeometry args={[2.6, 72]} />
          <meshStandardMaterial color="#d9c8a8" roughness={0.92} metalness={0.01} />
        </mesh>

        {/* Controles de cámara */}
        <OrbitControls
          enablePan={false}
          enableZoom={false}
          minPolarAngle={Math.PI / 2.6}
          maxPolarAngle={Math.PI / 1.75}
          autoRotate={autoRotate}
          autoRotateSpeed={1.8}
        />
      </Canvas>
    </article>
  )
}