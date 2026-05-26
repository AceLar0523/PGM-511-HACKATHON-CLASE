import { Avatar } from 'react-native-nice-avatar'
import type { AvatarConfig } from './avatarConfig'

type AvatarControlsPanelProps = {
  config: AvatarConfig
  autoRotate: boolean
  diceTexture: string
  onNextEyes: () => void
  onNextMouth: () => void
  onNextHair: () => void
  onNextSkinAndBackground: () => void
  onNextShirt: () => void
  onToggleRotate: () => void
  onNewDiceSeed: () => void
  onRandomize: () => void
}

export function AvatarControlsPanel({
  config,
  autoRotate,
  diceTexture,
  onNextEyes,
  onNextMouth,
  onNextHair,
  onNextSkinAndBackground,
  onNextShirt,
  onToggleRotate,
  onNewDiceSeed,
  onRandomize,
}: AvatarControlsPanelProps) {
  return (
    <aside className="controls-card">
      <h2>Controles del avatar</h2>

      <div className="button-row">
        <button type="button" onClick={onNextEyes}>
          Cambiar ojos
        </button>
        <button type="button" onClick={onNextMouth}>
          Cambiar boca
        </button>
        <button type="button" onClick={onNextHair}>
          Cambiar pelo
        </button>
      </div>

      <div className="button-row">
        <button type="button" onClick={onNextSkinAndBackground}>
          Piel y fondo
        </button>
        <button type="button" onClick={onNextShirt}>
          Camisa
        </button>
        <button type="button" onClick={onToggleRotate}>
          {autoRotate ? 'Pausar giro' : 'Activar giro'}
        </button>
      </div>

      <div className="button-row">
        <button type="button" onClick={onNewDiceSeed}>
          Nuevo seed DiceBear
        </button>
        <button type="button" onClick={onRandomize}>
          Aleatorio total
        </button>
      </div>

      <div className="preview">
        <div className="preview-item">
          <h3>Motor react-native-nice-avatar</h3>
          <Avatar {...config} />
        </div>
        <div className="preview-item">
          <h3>Preview DiceBear</h3>
          <img src={diceTexture} alt="Preview DiceBear" width={96} height={96} />
        </div>
      </div>
    </aside>
  )
}
