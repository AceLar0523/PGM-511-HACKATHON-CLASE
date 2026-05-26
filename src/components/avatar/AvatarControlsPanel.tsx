/**
 * AvatarControlsPanel.tsx
 *
 * Panel de controles del avatar.
 * Versión simplificada: sin cejas, sin gafas, sin fondo variable.
 * Los ojos tienen selector de color de iris.
 */

import type { EyesType, MouthType, HairStyle } from './AvatarHead3D'

export type { EyesType, MouthType, HairStyle }

// ─── Tipos ────────────────────────────────────────────────────────────────────

export type AvatarConfig = {
  skinColor:  string
  hairColor:  string
  shirtColor: string
  eyeColor:   string
  eyesType:   EyesType
  mouthType:  MouthType
  hairStyle:  HairStyle
  hasBeard:   boolean
}

type AvatarControlsPanelProps = {
  config:          AvatarConfig
  autoRotate:      boolean
  onNextEyes:      () => void
  onNextMouth:     () => void
  onNextHair:      () => void
  onNextEyeColor:  () => void
  onNextSkin:      () => void
  onNextShirt:     () => void
  onNextHairColor: () => void
  onToggleRotate:  () => void
  onToggleBeard:   () => void
  onRandomize:     () => void
}

// ─── Labels ───────────────────────────────────────────────────────────────────

const EYES_LABELS:  Record<EyesType,  string> = { Normal: 'Normal', Guiño: 'Guiño', Alegre: 'Alegre', Triste: 'Triste' }
const MOUTH_LABELS: Record<MouthType, string> = { Sonrisa: 'Sonrisa', Risa: 'Risa', Triste: 'Triste', Beso: 'Beso', Abierta: 'Abierta' }
const HAIR_LABELS:  Record<HairStyle, string> = { Normal: 'Normal', Corto: 'Corto', Largo: 'Largo', Mohawk: 'Mohawk', Pixie: 'Pixie', Calvo: 'Calvo' }

// ─── Componente ───────────────────────────────────────────────────────────────

export function AvatarControlsPanel({
  config,
  autoRotate,
  onNextEyes,
  onNextMouth,
  onNextHair,
  onNextEyeColor,
  onNextSkin,
  onNextShirt,
  onNextHairColor,
  onToggleRotate,
  onToggleBeard,
  onRandomize,
}: AvatarControlsPanelProps) {
  return (
    <aside className="controls-card" aria-label="Controles del avatar">
      <h2>Personalizar avatar</h2>

      {/* ── Rasgos ──────────────────────────────────────── */}
      <section className="control-group">
        <h3>Rasgos</h3>
        <div className="button-row">
          <button type="button" onClick={onNextEyes}>
            👁 Ojos · <em>{EYES_LABELS[config.eyesType]}</em>
          </button>
          <button type="button" onClick={onNextMouth}>
            👄 Boca · <em>{MOUTH_LABELS[config.mouthType]}</em>
          </button>
        </div>
        <div className="button-row">
          <button type="button" onClick={onNextHair}>
            💇 Pelo · <em>{HAIR_LABELS[config.hairStyle]}</em>
          </button>
          <button type="button" onClick={onNextEyeColor}>
            <span className="color-dot" style={{ background: config.eyeColor }} />
            Color iris
          </button>
        </div>
      </section>

      {/* ── Colores ─────────────────────────────────────── */}
      <section className="control-group">
        <h3>Colores</h3>
        <div className="button-row">
          <button type="button" onClick={onNextSkin}>
            <span className="color-dot" style={{ background: config.skinColor }} />
            Piel
          </button>
          <button type="button" onClick={onNextHairColor}>
            <span className="color-dot" style={{ background: config.hairColor }} />
            Cabello
          </button>
          <button type="button" onClick={onNextShirt}>
            <span className="color-dot" style={{ background: config.shirtColor }} />
            Camiseta
          </button>
        </div>
      </section>

      {/* ── Extras ──────────────────────────────────────── */}
      <section className="control-group">
        <h3>Extras</h3>
        <div className="button-row">
          <button
            type="button"
            onClick={onToggleBeard}
            className={config.hasBeard ? 'active' : ''}
          >
            🧔 {config.hasBeard ? 'Quitar barba' : 'Agregar barba'}
          </button>
          <button type="button" onClick={onToggleRotate}>
            {autoRotate ? '⏸ Pausar giro' : '▶ Activar giro'}
          </button>
        </div>
        <div className="button-row">
          <button type="button" className="btn-random" onClick={onRandomize}>
            🎲 Aleatorio total
          </button>
        </div>
      </section>

      {/* ── Info de librerías ───────────────────────────── */}
      {/* <section className="control-group lib-info">
        <h3>Librerías utilizadas</h3>
        <ul>
          <li><code>@react-three/fiber</code> — renderiza geometrías Three.js como JSX</li>
          <li><code>@react-three/drei</code> — <code>OrbitControls</code>, <code>Float</code>, <code>Environment</code>, <code>ContactShadows</code></li>
          <li><code>three</code> — motor 3D base: <code>THREE.Color</code>, geometrías, materiales</li>
        </ul>
        <p className="lib-note">
          El personaje 3D es 100 % geometrías propias.<br />
          Sin dependencias de texturas externas.
        </p>
      </section> */}
    </aside>
  )
}