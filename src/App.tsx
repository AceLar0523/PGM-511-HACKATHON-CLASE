import { useMemo, useState } from 'react'
import { renderToStaticMarkup } from 'react-dom/server'
import { createAvatar } from '@dicebear/core'
import { personas } from '@dicebear/collection'
import { Avatar } from 'react-native-nice-avatar'
import {
  AvatarControlsPanel,
  AvatarViewport3D,
  BACKGROUNDS,
  EYES,
  HAIR,
  INITIAL_CONFIG,
  MOUTHS,
  SHIRTS,
  SKINS,
  nextInList,
  randomItem,
  randomSeed,
  toDataUri,
  type AvatarConfig,
} from './components/avatar'
import './App.css'

function App() {
  const [config, setConfig] = useState<AvatarConfig>(INITIAL_CONFIG)
  const [diceSeed, setDiceSeed] = useState('alex-3d')
  const [autoRotate, setAutoRotate] = useState(true)

  const svgMarkup = useMemo(() => renderToStaticMarkup(<Avatar {...config} />), [config])
  const avatarTexture = useMemo(() => toDataUri(svgMarkup), [svgMarkup])

  const diceSvg = useMemo(
    () =>
      createAvatar(personas, {
        seed: diceSeed,
        size: 128,
        radius: 20,
        backgroundColor: ['f7d9a5', '8cb6d9', 'd98ca8', 'a6c18f'],
      }).toString(),
    [diceSeed],
  )
  const diceTexture = useMemo(() => toDataUri(diceSvg), [diceSvg])

  const randomize = () => {
    setConfig((prev) => ({
      ...prev,
      eyesType: randomItem(EYES),
      mouthType: randomItem(MOUTHS),
      hairType: randomItem(HAIR),
      skinColor: randomItem(SKINS),
      shirtColor: randomItem(SHIRTS),
      backgroundColor: randomItem(BACKGROUNDS),
    }))
    setDiceSeed(randomSeed('seed'))
  }

  return (
    <main className="avatar-lab">
      <header className="lab-header">
        <h1>Avatar 3D con DiceBear + react-native-nice-avatar</h1>
        <p>
          El rostro se genera con react-native-nice-avatar y se proyecta como textura en una escena 3D. DiceBear aporta un sello
          visual dinámico con seed editable.
        </p>
      </header>

      <section className="lab-grid">
        <AvatarViewport3D
          avatarTexture={avatarTexture}
          diceTexture={diceTexture}
          shirtColor={config.shirtColor}
          autoRotate={autoRotate}
        />

        <AvatarControlsPanel
          config={config}
          autoRotate={autoRotate}
          diceTexture={diceTexture}
          onNextEyes={() => setConfig((prev) => ({ ...prev, eyesType: nextInList(EYES, prev.eyesType) }))}
          onNextMouth={() => setConfig((prev) => ({ ...prev, mouthType: nextInList(MOUTHS, prev.mouthType) }))}
          onNextHair={() => setConfig((prev) => ({ ...prev, hairType: nextInList(HAIR, prev.hairType) }))}
          onNextSkinAndBackground={() =>
            setConfig((prev) => ({
              ...prev,
              skinColor: nextInList(SKINS, prev.skinColor),
              backgroundColor: nextInList(BACKGROUNDS, prev.backgroundColor),
            }))
          }
          onNextShirt={() => setConfig((prev) => ({ ...prev, shirtColor: nextInList(SHIRTS, prev.shirtColor) }))}
          onToggleRotate={() => setAutoRotate((prev) => !prev)}
          onNewDiceSeed={() => setDiceSeed(randomSeed('dice'))}
          onRandomize={randomize}
        />
      </section>
    </main>
  )
}

export default App
