/**
 * AvatarHead3D.tsx
 *
 * Personaje 3D con geometrías Three.js / React Three Fiber.
 * Versión simplificada:
 *   - Ojos 2D (círculos planos) con color personalizable
 *   - Sin orejas, sin brazos, sin cejas, sin gafas
 *   - Cabello estable con casquetes esféricos + cápsulas
 *
 * @react-three/fiber  → <mesh>, <group>, geometrías como JSX
 * @react-three/drei   → helpers de iluminación / controles (usados en Viewport)
 * three               → THREE.Color para manipulación de colores
 */

import * as THREE from 'three'

// ─── Tipos ────────────────────────────────────────────────────────────────────

export type EyesType  = 'Normal' | 'Guiño' | 'Alegre' | 'Triste'
export type MouthType = 'Sonrisa' | 'Risa' | 'Triste' | 'Beso' | 'Abierta'
export type HairStyle = 'Normal' | 'Corto' | 'Largo' | 'Mohawk' | 'Pixie' | 'Calvo'

export type AvatarHead3DProps = {
  skinColor:  string
  hairColor:  string
  shirtColor: string
  eyeColor:   string   // color del iris
  eyesType:   EyesType
  mouthType:  MouthType
  hairStyle:  HairStyle
  hasBeard?:  boolean
}

// ─── Helpers ──────────────────────────────────────────────────────────────────

function darken(hex: string, factor = 0.25): string {
  const c = new THREE.Color(hex)
  c.multiplyScalar(1 - factor)
  return `#${c.getHexString()}`
}

// ─── Sub-componentes ──────────────────────────────────────────────────────────

/** Ojo 2D: círculo plano de iris + pupila + brillo */
function Eye({ x, eyesType, eyeColor }: { x: number; eyesType: EyesType; eyeColor: string }) {
  const zFace = 0.99
  const yBase = 0.48  // 0.14 (centro cabeza) + 0.34 (offset vertical)

  if (eyesType === 'Alegre') {
    return (
      <mesh position={[x, yBase, zFace - 0.04]} rotation={[0, 0, x < 0 ? 0 : Math.PI]}>
        <torusGeometry args={[0.1, 0.022, 10, 20, Math.PI]} />
        <meshStandardMaterial color="#1a1008" roughness={0.6} />
      </mesh>
    )
  }

  if (eyesType === 'Triste') {
    return (
      <mesh position={[x, yBase + 0.03, zFace - 0.04]} rotation={[0, 0, x < 0 ? Math.PI : 0]}>
        <torusGeometry args={[0.1, 0.022, 10, 20, Math.PI]} />
        <meshStandardMaterial color="#1a1008" roughness={0.6} />
      </mesh>
    )
  }

  if (eyesType === 'Guiño' && x > 0) {
    // ojo derecho cerrado (arco)
    return (
      <mesh position={[x, yBase, zFace - 0.04]} rotation={[0, 0, Math.PI]}>
        <torusGeometry args={[0.1, 0.022, 10, 20, Math.PI]} />
        <meshStandardMaterial color="#1a1008" roughness={0.6} />
      </mesh>
    )
  }

  // Normal / ojo abierto: círculos planos 2D
  return (
    <group>
      {/* Iris */}
      <mesh position={[x, yBase, zFace]}>
        <circleGeometry args={[0.115, 24]} />
        <meshStandardMaterial color={eyeColor} roughness={0.3} metalness={0.05} />
      </mesh>
      {/* Pupila */}
      <mesh position={[x, yBase, zFace + 0.001]}>
        <circleGeometry args={[0.058, 20]} />
        <meshStandardMaterial color="#0d0905" roughness={0.3} />
      </mesh>
      {/* Brillo */}
      <mesh position={[x + 0.035, yBase + 0.035, zFace + 0.002]}>
        <circleGeometry args={[0.025, 12]} />
        <meshStandardMaterial color="#ffffff" roughness={0.1} />
      </mesh>
    </group>
  )
}

/** Boca según tipo */
function Mouth({ mouthType }: { mouthType: MouthType }) {
  const lipColor   = '#c86b5a'
  const teethColor = '#f0ece4'
  const yPos = -0.04  // 0.14 (centro) - 0.18 (offset)

  if (mouthType === 'Sonrisa') return (
    <mesh position={[0, yPos, 0.97]}>
      <torusGeometry args={[0.14, 0.038, 12, 28, Math.PI]} />
      <meshStandardMaterial color={lipColor} roughness={0.5} />
    </mesh>
  )

  if (mouthType === 'Risa') return (
    <group position={[0, yPos, 0.97]}>
      <mesh>
        <torusGeometry args={[0.19, 0.04, 12, 28, Math.PI]} />
        <meshStandardMaterial color={lipColor} roughness={0.5} />
      </mesh>
      <mesh position={[0, -0.09, 0]} scale={[1.6, 0.7, 0.5]}>
        <sphereGeometry args={[0.11, 14, 14]} />
        <meshStandardMaterial color="#2a0a08" roughness={0.9} />
      </mesh>
      <mesh position={[0, -0.04, 0.02]}>
        <boxGeometry args={[0.26, 0.06, 0.04]} />
        <meshStandardMaterial color={teethColor} roughness={0.3} />
      </mesh>
    </group>
  )

  if (mouthType === 'Triste') return (
    <mesh position={[0, yPos, 0.97]} rotation={[0, 0, Math.PI]}>
      <torusGeometry args={[0.14, 0.038, 12, 28, Math.PI]} />
      <meshStandardMaterial color={lipColor} roughness={0.5} />
    </mesh>
  )

  if (mouthType === 'Beso') return (
    <mesh position={[0, yPos, 0.97]}>
      <torusGeometry args={[0.09, 0.055, 12, 28]} />
      <meshStandardMaterial color={lipColor} roughness={0.5} />
    </mesh>
  )

  // Abierta
  return (
    <group position={[0, yPos, 0.97]}>
      <mesh>
        <torusGeometry args={[0.14, 0.038, 12, 28, Math.PI]} />
        <meshStandardMaterial color={lipColor} roughness={0.5} />
      </mesh>
      <mesh position={[0, -0.07, 0]} scale={[1.4, 0.8, 0.5]}>
        <sphereGeometry args={[0.09, 12, 12]} />
        <meshStandardMaterial color="#2a0a08" roughness={0.9} />
      </mesh>
    </group>
  )
}

/** Cabello según estilo */
function Hair({ style, color, skinColor }: { style: HairStyle; color: string; skinColor: string }) {
  if (style === 'Calvo') return null

  const hairMat = <meshStandardMaterial color={color} roughness={0.72} metalness={0.08} />
  const headY = 0.66  // 0.14 + 0.52

  if (style === 'Normal') return (
    <mesh position={[0, headY, 0]}>
      <sphereGeometry args={[1.12, 48, 48, 0, Math.PI * 2, 0, Math.PI * 0.52]} />
      {hairMat}
    </mesh>
  )

  if (style === 'Corto') return (
    <mesh position={[0, headY - 0.02, 0]}>
      <sphereGeometry args={[1.09, 48, 48, 0, Math.PI * 2, 0, Math.PI * 0.48]} />
      {hairMat}
    </mesh>
  )

  if (style === 'Largo') return (
    <group>
      <mesh position={[0, headY, 0]}>
        <sphereGeometry args={[1.13, 48, 48, 0, Math.PI * 2, 0, Math.PI * 0.52]} />
        {hairMat}
      </mesh>
      {([-1, 1] as const).map((side) => (
        <mesh key={side} position={[side * 1.0, 0.14 - 0.6, 0]}>
          <capsuleGeometry args={[0.18, 1.4, 6, 12]} />
          {hairMat}
        </mesh>
      ))}
    </group>
  )

  if (style === 'Mohawk') return (
    <group>
      <mesh position={[0, headY, 0]}>
        <sphereGeometry args={[1.07, 36, 36, 0, Math.PI * 2, 0, Math.PI * 0.45]} />
        <meshStandardMaterial color={darken(skinColor, 0.08)} roughness={0.9} />
      </mesh>
      {([-0.06, 0, 0.06] as const).map((x, i) => (
        <mesh key={i} position={[x, 0.14 + 1.1 + i * 0.05, 0]} rotation={[0.1, 0, 0]}>
          <capsuleGeometry args={[0.085, 0.5 + i * 0.08, 4, 10]} />
          {hairMat}
        </mesh>
      ))}
    </group>
  )

  if (style === 'Pixie') return (
    <group>
      <mesh position={[0, headY - 0.02, 0]}>
        <sphereGeometry args={[1.1, 48, 48, 0, Math.PI * 2, 0, Math.PI * 0.5]} />
        {hairMat}
      </mesh>
      <mesh position={[0.35, 0.14 + 0.9, 0.62]} rotation={[0.5, 0.5, 0.3]}>
        <capsuleGeometry args={[0.07, 0.32, 4, 8]} />
        {hairMat}
      </mesh>
    </group>
  )

  return null
}

/** Nariz */
function Nose({ skinColor }: { skinColor: string }) {
  return (
    <group position={[0, 0.22, 1.02]}>
      <mesh>
        <sphereGeometry args={[0.09, 20, 20]} />
        <meshStandardMaterial color={darken(skinColor, 0.08)} roughness={0.9} />
      </mesh>
      {([-0.1, 0.1] as const).map((x) => (
        <mesh key={x} position={[x, -0.04, 0]}>
          <sphereGeometry args={[0.048, 14, 14]} />
          <meshStandardMaterial color={darken(skinColor, 0.15)} roughness={0.9} />
        </mesh>
      ))}
    </group>
  )
}

/** Barba opcional */
function Beard({ hairColor }: { hairColor: string }) {
  const bm = darken(hairColor, 0.1)
  return (
    <group>
      <mesh position={[0, 0.14 - 0.56, 0.55]} scale={[1, 0.62, 0.7]}>
        <sphereGeometry args={[0.52, 20, 20]} />
        <meshStandardMaterial color={bm} roughness={0.8} />
      </mesh>
      {([-0.3, 0.3] as const).map((x) => (
        <mesh key={x} position={[x, 0.14 - 0.38, 0.72]} scale={[0.7, 0.8, 0.5]}>
          <sphereGeometry args={[0.28, 14, 14]} />
          <meshStandardMaterial color={bm} roughness={0.8} />
        </mesh>
      ))}
    </group>
  )
}

// ─── Componente principal ─────────────────────────────────────────────────────

export function AvatarHead3D({
  skinColor,
  hairColor,
  shirtColor,
  eyeColor,
  eyesType,
  mouthType,
  hairStyle,
  hasBeard = false,
}: AvatarHead3DProps) {
  return (
    <group>

      {/* Cuello */}
      <mesh position={[0, -0.88, 0]}>
        <cylinderGeometry args={[0.34, 0.4, 0.55, 28]} />
        <meshStandardMaterial color={skinColor} roughness={0.85} />
      </mesh>

      {/* Cabeza */}
      <mesh position={[0, 0.14, 0]}>
        <sphereGeometry args={[1, 64, 64]} />
        <meshStandardMaterial color={skinColor} roughness={0.82} metalness={0.04} />
      </mesh>

      {/* Cabello */}
      <Hair style={hairStyle} color={hairColor} skinColor={skinColor} />

      {/* Nariz */}
      <Nose skinColor={skinColor} />

      {/* Ojos */}
      <Eye x={-0.32} eyesType={eyesType} eyeColor={eyeColor} />
      <Eye x={ 0.32} eyesType={eyesType} eyeColor={eyeColor} />

      {/* Boca */}
      <Mouth mouthType={mouthType} />

      {/* Barba (opcional) */}
      {hasBeard && <Beard hairColor={hairColor} />}

      {/* Camiseta */}
      <mesh position={[0, -1.38, 0]}>
        <cylinderGeometry args={[0.88, 1.08, 1.4, 40]} />
        <meshStandardMaterial color={shirtColor} roughness={0.75} />
      </mesh>

      {/* Hombros redondeados (sin brazos) */}
      {([-1, 1] as const).map((side) => (
        <mesh key={side} position={[side * 0.95, -0.88, 0]}>
          <sphereGeometry args={[0.42, 20, 20]} />
          <meshStandardMaterial color={shirtColor} roughness={0.75} />
        </mesh>
      ))}

      {/* Cuello de camiseta */}
      <mesh position={[0, -0.7, 0]}>
        <torusGeometry args={[0.42, 0.07, 10, 32]} />
        <meshStandardMaterial color={darken(shirtColor, 0.12)} roughness={0.8} />
      </mesh>

    </group>
  )
}