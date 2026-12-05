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
        <section className = "rounded-2xl border border-[#23272F] bg-[#171A20] p-6 lg:flex-1">
          ルーレット
        </section>

        <section className = "lg:flex-[1.3]">
          条件と写真一覧：{characters.length}人
        </section>
      </main>
    </div>
  )
}

export default App