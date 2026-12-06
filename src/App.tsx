import { useState } from 'react'
import { characters, type Character } from './characters'

function App() {
  const [characterList, setCharacterList] = useState(characters)

  const toggleCharacter = (id: number) => {
    setCharacterList(
      characterList.map((character) =>
        character.id === id
          ? { ...character, isExcluded: !character.isExcluded }
          : character
      )
    )
  }

  const [excludeAfterSpin, setExcludeAfterSpin] = useState(true)

  const resetCharacters = () => {
    setCharacterList(
      characterList.map((character) => ({ ...character, isExcluded: false}))
    )
  }

  const [winner, setWinner] = useState < Character | null > (null)
  const [message,setMessage] = useState('')

  const spin = () => {
    const candidates = characterList.filter((character) => !character.isExcluded)

    if (candidates.length === 0) {
      setMessage('キャラがいません')
      return
    }

    const picked = candidates[Math.floor(Math.random() * candidates.length)]
    setWinner(picked)
    setMessage('')

    if (excludeAfterSpin) {
      setCharacterList(
        characterList.map((character) =>
          character.id === picked.id ? { ...character, isExcluded: true } : character
        )
      )
    }
  }

  const centerIndex = winner ? characterList.findIndex((character) => character.id === winner.id) : 0
  const strip = [-3, -2, -1, 0, 1, 2, 3].map(
    (offset) => characterList[(centerIndex + offset + characterList.length) % characterList.length]
  )

  return(
    <div className = "min-h-screen bg-[#121419] text-[#EDEFF3]">
      <header className = "flex items-center gap-3 p-5">
        <h1 className = "p-5 text-xl font-bold">キャラピック　ルーレット</h1>
        <span className  = "rounded-full border border-[#E0A84A] px-3 py-1 text-xs text-[#E0A84A]">
          サバイバー
        </span>
      </header>

      <main className = "flex flex-col gap-6 px-4 pb-32 lg:flex-row lg:px-12">
        <section className = "flex flex-col items-center gap-3 rounded-2xl border border-[#23272F] bg-[#171A20] py-8 lg:flex-1">
          <div className = "text-[#E0A84A]">▼</div>

          <div className = "flex w-full items-center justify-center gap-2 overflow-hidden">
            {strip.map((character, index) => (
              <div
                key = {character.id}
                className = {
                  index === 3
                    ? 'flex h-28 w-24 shrink-0 items-center justify-center rounded-xl border-2 border-[#E0A84A] bg-[#2B3240] text-sm'
                    : 'flex h-20 w-16 shrink-0 items-center justify-center rounded-xl border border-[#2A2E37] bg-[#1E222B] text-xs text-[#A3A9B5]'
                  }
                >
                  {character.name}
                </div>
              ))}
            </div>

            <div className = "text-[#E0A84A]">▲</div>

            <p className = "text-[#A3A9B5]">
              当たり：<span className = "text-lg font-bold text-[#EDEFF3]">{winner ? winner.name : 'まだ回していません'}</span>
            </p>
            {message && <p className = "text-sm text-[#E8806F]">{message}</p>}

        </section>

        <section className = "lg:flex-[1.3]">
          <div className = "flex flex-wrap items-center justify-between gap-3 border-b border-[#2A2E37] pb-3">
              <label className = "flex min-h-11 cursor-pointer items-center gap-2 text-sm">
                <input 
                  type = "checkbox"
                  checked = {excludeAfterSpin}
                  onChange = {() => setExcludeAfterSpin(!excludeAfterSpin)}
                  className = "h-5 w-5 accent-[#E0A84A]"
                />
                出たキャラを除外する
              </label>

              <button
                type = "button"
                onClick = {resetCharacters}
                className = "min-h-11 rounded-lg border border-[#3A3F4A] bg-[#1E222B] px-4 text-sm"
              >
                リセット
              </button>
          </div>

          <p className = "mt-3 text-xs text-[#A3A9B5]">
              タップで候補から外す/戻す({characters.length}人)
          </p>

          <div className= "mt-3 grid grid-cols-4 gap-3 lg:grid-cols-6">
            {characterList.map((character) => (
              <button
                key = {character.id}
                type = "button"
                onClick = {() => toggleCharacter(character.id)}
                className = {
                  character.isExcluded
                    ? 'flex aspect-square items-center justify-center rounded-xl border border-[#262A31] bg-[#1A1C21] text-xs text-[#5C616B]'
                    : 'flex aspect-square items-center justify-center rounded-xl border border-[#3A4252] bg-[#2B3240] text-xs text-[#EDEFF3]'
                }
              >
                {character.name}
              </button>
            ))}
          </div>
        </section>

      </main>

      <button
        type  =  "button"
        onClick = {spin}
        className = "fixed bottom-6 right-5 h-20 w-20 rounded-full bg-[#E0A84A] text-base font-bold text-[#121419] shadow-lg lg:bottom-8 lg:right-8 lg:h-24 lg:w-24 lg:text-lg"
      >
        回す
      </button>
    </div>
  )
}

export default App