import { Canvas } from '@react-three/fiber'
import { Environment, Float, OrbitControls } from '@react-three/drei'
import { AvatarHead3D } from './AvatarHead3D'

type AvatarViewport3DProps = {
  avatarTexture: string
  diceTexture: string
  shirtColor: string
  autoRotate: boolean
}

export function AvatarViewport3D({ avatarTexture, diceTexture, shirtColor, autoRotate }: AvatarViewport3DProps) {
  return (
    <article className="viewport-card" aria-label="Visor 3D del avatar">
      <Canvas camera={{ position: [0, 0.2, 4.2], fov: 44 }}>
        <color attach="background" args={['#f4e8d4']} />
        <ambientLight intensity={0.72} />
        <directionalLight position={[3, 5, 3]} intensity={1.2} />
        <directionalLight position={[-4, 2, -1]} intensity={0.35} />
        <Environment preset="sunset" />

        <Float speed={1.3} rotationIntensity={0.3} floatIntensity={0.4}>
          <AvatarHead3D avatarTexture={avatarTexture} dicebearTexture={diceTexture} shirtColor={shirtColor} />
        </Float>

        <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -1.8, 0]}>
          <circleGeometry args={[2.4, 80]} />
          <meshStandardMaterial color="#d8c39f" roughness={0.9} metalness={0.02} />
        </mesh>

        <OrbitControls
          enablePan={false}
          enableZoom={false}
          minPolarAngle={Math.PI / 2.4}
          maxPolarAngle={Math.PI / 1.8}
          autoRotate={autoRotate}
          autoRotateSpeed={1.6}
        />
      </Canvas>
    </article>
  )
}
