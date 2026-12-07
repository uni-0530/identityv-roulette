import { useEffect, useState } from 'react'
import { useAnimate } from 'motion/react'
import { characters, type Character } from './characters'
import { fetchState, updateCharacter, resetAllCharacters, updateSettings } from './api'
import { playTick, playClick, playStop, isMuted, setMuted } from './sound'

const CARD_WIDTH = 112
const GAP = 8
const STEP = CARD_WIDTH + GAP
const PAD_CARDS = 8   
const SPIN_CARDS = 48 

const position = (index: number) => -(index * STEP + CARD_WIDTH / 2)

function App() {
  const [characterList, setCharacterList] = useState(characters)

  const toggleCharacter = (id: number) => {
    playClick()
    const target = characterList.find((character) => character.id === id)
    if (target) updateCharacter(id, !target.isExcluded)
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
    playClick()
    resetAllCharacters()
    setCharacterList(
      characterList.map((character) => ({ ...character, isExcluded: false}))
    )
  }

  const [winner, setWinner] = useState<Character | null>(null)
  const [message, setMessage] = useState('')

  const [scope, animate] = useAnimate()
  const [reel, setReel] = useState<Character[]>(Array.from({ length: 3 }, () => characters).flat())
  const [isSpinning, setIsSpinning] = useState(false)
  const [muted, setMutedState] = useState(isMuted())

  const toggleMute = () => {
    setMuted(!muted)
    setMutedState(!muted)
    if (muted) playClick()
  }
  
  useEffect(() => {
    fetchState()
      .then((state) => {
        setCharacterList(state.characters)
        setExcludeAfterSpin(state.excludeAfterSpin)
      })
      .catch(() => {
        setMessage('データを読み込めませんでした。\nサーバーが動いているか確認してください')
      })
  }, [])

  const spin = async () => {
    if (isSpinning) return

    const candidates = characterList.filter((character) => !character.isExcluded)
    if (candidates.length === 0) {
      setMessage('キャラがいません')
      return
    }

    const picked = candidates[Math.floor(Math.random() * candidates.length)]
    setMessage('')
    setIsSpinning(true)
    playClick()

    const n = candidates.length
    const pad = Math.ceil(PAD_CARDS / n)
    const pickedIndex = candidates.findIndex((character) => character.id === picked.id)

    const targetIndex = pad * n + pickedIndex
    const startIndex = targetIndex + SPIN_CARDS
    const totalLoops = Math.ceil((startIndex + PAD_CARDS) / n) + 1

    setReel(Array.from({ length: totalLoops }, () => candidates).flat())

    let lastIndex = startIndex
    await animate(position(startIndex), position(targetIndex), {
      duration: 5,
      ease: [0.33, 1, 0.68, 1],
      onUpdate: (x) => {
        scope.current.style.transform = `translateX(${x}px)`
        const index = Math.round((-x - CARD_WIDTH / 2) / STEP)
        if (index !== lastIndex) {
          lastIndex = index
          playTick()
        }
      },
    })
    playStop()

    setWinner(picked)
    if (excludeAfterSpin) {
      updateCharacter(picked.id, true)
      setCharacterList((list) =>
        list.map((character) =>
          character.id === picked.id ? { ...character, isExcluded:true } : character
        )
      )
    }
    setIsSpinning(false)
  }

    useEffect(() => {
    if (isSpinning) return

    const visible = characterList.filter(
      (character) => !character.isExcluded || character.id === winner?.id
    )
    if (visible.length === 0) {
      setReel([])
      return
    }

    const n = visible.length
    const pad = Math.ceil(PAD_CARDS / n)
    const centerIndex = winner ? visible.findIndex((character) => character.id === winner.id) : 0

    setReel(Array.from({ length: pad * 2 + 1 }, () => visible).flat())
    scope.current.style.transform = `translateX(${position(pad * n + Math.max(centerIndex, 0))}px)`
  }, [characterList, winner, isSpinning])

  return(
    <div className = "min-h-screen bg-[#121419] bg-[radial-gradient(ellipse_at_top,#2a2f3a_0%,#14161b_55%,#0a0b0e_100%)] bg-fixed text-[#EDEFF3] select-none">
      <header className = "flex items-center gap-2 px-4 py-4 sm:gap-3 sm:p-5">
        <h1 className = "font-mincho whitespace-nowrap text-lg font-bold tracking-wider text-[#D9B26A] sm:text-2xl">キャラピック　ルーレット</h1>
        <span className  = "shrink-0 whitespace-nowrap rounded-full border border-[#E0A84A] px-3 py-1 text-xs text-[#E0A84A]">
          サバイバー
        </span>

                <button
          type="button"
          onClick={toggleMute}
          aria-label={muted ? '音をオンにする' : '音をオフにする'}
          className="ml-auto flex h-11 w-11 items-center justify-center rounded-full border border-[#3A3F4A] bg-[#1E222B] text-lg transition hover:border-[#D9B26A]"
        >
          {muted ? '🔇' : '🔊'}
        </button>

      </header>

      <main className = "flex flex-col gap-6 px-4 pb-32 lg:flex-row lg:px-12">
        <section className = "flex flex-col items-center gap-3 rounded-2xl border border-[#23272F] bg-[#171A20] py-8 lg:flex-1 lg:sticky lg:top-6 lg:self-start">
          <div className = "text-[#E0A84A]">▼</div>

          <div className = "relative h-44 w-full overflow-hidden">
            <div
              ref = {scope}
              className = "absolute inset-y-0 left-1/2 flex items-center gap-2"
              style = {{ transform: `translateX(${position(characters.length)}px)` }}
              >
                {reel.map((character, index) => (
                  <div
                    key = {`${index}-${character.id}`}
                    className = "relative flex h-28 w-28 shrink-0 items-center justify-center overflow-hidden rounded-xl border border-[#2A2E37] bg-[#1E222B] text-xs"
                  >
                    {character.image ? (
                      <img
                        src={`/characters/${character.image}`}
                        alt={character.name}
                        draggable={false}
                        className="h-full w-full object-cover"
                      />
                    ) : (
                      character.name
                    )}
                    <span className="pointer-events-none absolute inset-0 rounded-xl shadow-[inset_0_0_14px_rgba(0,0,0,0.85)]" />
                  </div>
                ))}
              </div>
              
              <div 
                className = {
                  winner && !isSpinning
                    ? 'pointer-events-none absolute inset-y-0 left-1/2 my-auto h-32 w-32 -translate-x-1/2 scale-110 rounded-2xl border-2 border-[#E0A84A] shadow-[0_0_24px_rgba(224,168,74,0.8)] transition duration-300'
                    : 'pointer-events-none absolute inset-y-0 left-1/2 my-auto h-32 w-32 -translate-x-1/2 rounded-2xl border-2 border-[#E0A84A] transition duration-300'
                }
              />
          </div>

          <div className = "text-[#E0A84A]">▲</div>

          <p className = "text-[#A3A9B5]">
            キャラ：<span className = "font-mincho text-lg font-bold text-[#EDEFF3]">{isSpinning ? '…' : winner ? winner.name : '...'}</span>
          </p>
          {message && <p className = "whitespace-pre-line text-center text-sm text-[#E8806F]">{message}</p>}

        </section>

        <section className = "lg:flex-[1.3]">
          <div className = "flex flex-wrap items-center justify-between gap-3 border-b border-[#2A2E37] pb-3">
              <label className = "flex min-h-11 cursor-pointer items-center gap-2 text-sm">
                <input 
                  type = "checkbox"
                  checked = {excludeAfterSpin}
                    onChange = {() => {
                      playClick()
                      setExcludeAfterSpin(!excludeAfterSpin)
                      updateSettings(!excludeAfterSpin)
                    }}
                  className = "h-5 w-5 accent-[#E0A84A]"
                />
                出たキャラを除外する
              </label>

              <button
                type = "button"
                onClick = {resetCharacters}
                disabled = {isSpinning}
                className = "min-h-11 rounded-lg border border-[#3A3F4A] bg-[#1E222B] px-4 text-sm disabled:opacity-40 transition enabled:hover:border-[#D9B26A] enabled:hover:text-[#D9B26A] enabled:hover:shadow-[0_0_12px_rgba(217,178,106,0.4)]"
              >
                リセット
              </button>
          </div>

          <p className = "mt-3 text-xs text-[#A3A9B5]">
              タップで候補から外す/戻す({characterList.length}人)
          </p>

          <div className= "mt-3 grid grid-cols-4 gap-2 sm:grid-cols-6 xl:grid-cols-8">
            {characterList.map((character) => (
              <button
                key = {character.id}
                type = "button"
                onClick = {() => toggleCharacter(character.id)}
                disabled = {isSpinning}
                className = {
                  character.isExcluded
                    ? 'relative overflow-hidden flex aspect-square items-center justify-center rounded-xl border border-[#262A31] bg-[#1A1C21] text-xs text-[#5C616B]'
                    : 'relative overflow-hidden flex aspect-square items-center justify-center rounded-xl border border-[#3A4252] bg-[#2B3240] text-xs text-[#EDEFF3] transition enabled:hover:border-[#D9B26A] enabled:hover:shadow-[0_0_12px_rgba(217,178,106,0.6)]'
                }
              >
                {character.image ? (
                  <img
                    src={`/characters/${character.image}`}
                    alt={character.name}
                    draggable={false}
                    className={character.isExcluded ? 'h-full w-full object-cover grayscale opacity-40' : 'h-full w-full object-cover'}
                  />
                ) : (
                  character.name
                )}
                <span className="pointer-events-none absolute inset-0 rounded-xl shadow-[inset_0_0_18px_rgba(0,0,0,0.85)]" />
              </button>
            ))}
          </div>
        </section>

      </main>

      <button
        type  =  "button"
        onClick = {spin}
        className = "fixed bottom-6 right-5 h-20 w-20 rounded-full bg-[#E0A84A] text-base font-bold text-[#121419] shadow-lg lg:bottom-8 lg:right-8 lg:h-24 lg:w-24 lg:text-lg transition hover:scale-105 hover:shadow-[0_0_24px_rgba(224,168,74,0.7)] active:scale-95"
      >
        pick
      </button>
    </div>
  )
}

export default App