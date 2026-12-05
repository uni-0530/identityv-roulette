import { characters } from './characters'

function App() {
  return(
    <div className = "min-h-screen bg-[#121419] text-[#EDEFF3]">
      <h1 className = "p-5 text-xl font-bold">キャラピック　ルーレット</h1>
      <p className = "px-5">キャラの数：{characters.length}人</p>
    </div>
  )
}

export default App