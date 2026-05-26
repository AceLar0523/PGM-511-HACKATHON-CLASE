import { useMemo } from 'react'
import { TextureLoader } from 'three'

type AvatarHead3DProps = {
  avatarTexture: string
  dicebearTexture: string
  shirtColor: string
}

export function AvatarHead3D({ avatarTexture, dicebearTexture, shirtColor }: AvatarHead3DProps) {
  const faceTexture = useMemo(() => new TextureLoader().load(avatarTexture), [avatarTexture])
  const decalTexture = useMemo(() => new TextureLoader().load(dicebearTexture), [dicebearTexture])

  return (
    <group>
      <mesh position={[0, 0.15, 0]}>
        <sphereGeometry args={[1, 72, 72]} />
        <meshStandardMaterial color="#f0e7da" metalness={0.05} roughness={0.82} />
      </mesh>

      <mesh position={[0, 0.16, 1.32]} renderOrder={10}>
        <planeGeometry args={[2.02, 2.02]} />
        <meshBasicMaterial
          map={faceTexture}
          transparent
          toneMapped={false}
          depthTest={false}
          depthWrite={false}
        />
      </mesh>

      <mesh position={[0, -1.05, 0]}>
        <cylinderGeometry args={[0.82, 0.95, 1.45, 38]} />
        <meshStandardMaterial color={shirtColor} roughness={0.75} />
      </mesh>

      <mesh position={[0, -0.65, 0.9]} renderOrder={11}>
        <planeGeometry args={[0.64, 0.64]} />
        <meshBasicMaterial
          map={decalTexture}
          transparent
          toneMapped={false}
          depthTest={false}
          depthWrite={false}
        />
      </mesh>
    </group>
  )
}
