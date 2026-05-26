/**
 * App.tsx  —  Avatar 3D
 *
 * Integra AvatarViewport3D + AvatarControlsPanel con estado central (AvatarConfig).
 * Sin dependencias de DiceBear ni nice-avatar: el personaje 3D es la única preview.
 */

import { useState } from 'react'
import {
  AvatarViewport3D,
  AvatarControlsPanel,
  EYES,
  MOUTHS,
  HAIRS,
  EYE_COLORS,
  HAIR_COLORS,
  SKIN_COLORS,
  SHIRT_COLORS,
  INITIAL_CONFIG,
  nextInList,
  randomItem,
  type AvatarConfig,
} from './components/avatar'
import './App.css'

function App() {
  const [config, setConfig] = useState<AvatarConfig>(INITIAL_CONFIG)
  const [autoRotate, setAutoRotate] = useState(true)

  const update = (partial: Partial<AvatarConfig>) =>
    setConfig((prev) => ({ ...prev, ...partial }))

  const randomize = () =>
    update({
      eyesType:   randomItem(EYES),
      eyeColor:   randomItem(EYE_COLORS),
      mouthType:  randomItem(MOUTHS),
      hairStyle:  randomItem(HAIRS),
      hairColor:  randomItem(HAIR_COLORS),
      skinColor:  randomItem(SKIN_COLORS),
      shirtColor: randomItem(SHIRT_COLORS),
      hasBeard:   Math.random() > 0.6,
    })

  return (
    <main className="avatar-lab">
      <header className="lab-header">
        <h1>Avatar 3D: Alexis Mujica y Gisselle Severich</h1>
        <p>HITO 4</p>
      </header>

      <section className="lab-grid">
        <AvatarViewport3D
          skinColor={config.skinColor}
          hairColor={config.hairColor}
          shirtColor={config.shirtColor}
          eyeColor={config.eyeColor}
          eyesType={config.eyesType}
          mouthType={config.mouthType}
          hairStyle={config.hairStyle}
          hasBeard={config.hasBeard}
          autoRotate={autoRotate}
        />

        <AvatarControlsPanel
          config={config}
          autoRotate={autoRotate}
          onNextEyes={()      => update({ eyesType:  nextInList(EYES,        config.eyesType)  })}
          onNextMouth={()     => update({ mouthType: nextInList(MOUTHS,      config.mouthType) })}
          onNextHair={()      => update({ hairStyle: nextInList(HAIRS,       config.hairStyle) })}
          onNextEyeColor={()  => update({ eyeColor:  nextInList(EYE_COLORS,  config.eyeColor)  })}
          onNextSkin={()      => update({ skinColor:  nextInList(SKIN_COLORS,  config.skinColor)  })}
          onNextHairColor={() => update({ hairColor:  nextInList(HAIR_COLORS,  config.hairColor)  })}
          onNextShirt={()     => update({ shirtColor: nextInList(SHIRT_COLORS, config.shirtColor) })}
          onToggleRotate={()  => setAutoRotate((prev) => !prev)}
          onToggleBeard={()   => update({ hasBeard: !config.hasBeard })}
          onRandomize={randomize}
        />
      </section>
    </main>
  )
}

export default App
