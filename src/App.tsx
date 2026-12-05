import { characters } from './characters'

function App() {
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
            {characters.slice(0, 7).map((character, index) => (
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
              当たり：<span className = "text-lg front-bold text-[#EDEFF3]">{characters[3].name}</span>
            </p>
        </section>

        <section className = "lg:flex-[1.3]">
          <div className = "flex flex-wrap items-center justify-between gap-3 border-b border-[#2A2E37] pb-3">
              <label className = "flex min-h-11 cursor-pointer items-center gap-2 text-sm">
                <input type = "checkbox" defaultChecked className = "h-5 w-5 accent-[#E0A84A]"/>
                出たキャラを除外する
              </label>

              <button
                type = "button"
                className = "min-h-11 rounded-lg border border-[#3A3F4A] bg-[#1E222B] px-4 text-sm"
              >
                リセット
              </button>
          </div>

          <p className = "mt-3 text-xs text-[#A3A9B5]">
              タップで候補から外す/戻す({characters.length}人)
          </p>
        </section>

      </main>
    </div>
  )
}

export default App