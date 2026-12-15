import { Search, Zap } from 'lucide-react'
import { useStore } from '../../store/useStore'
import { useClock } from '../../hooks/useClock'

export function Topbar() {
  const { search, setSearch, getStats } = useStore()
  const { xp } = getStats()
  const time = useClock()

  return (
    <header className="h-12 bg-dr-bg1 border-b border-dr-bd2 flex items-center px-4 gap-4 flex-shrink-0 z-10">
      {/* Logo */}
      <div className="flex items-center gap-2.5 mr-4 flex-shrink-0">
        <Logo />
        <div className="flex flex-col leading-none">
          <span className="text-[13px] font-bold text-dr-green tracking-[.2em] animate-flicker glow-green">
            DARKROOT
          </span>
          <span className="text-[7px] text-dr-t4 tracking-[.1em] mt-0.5">v0.1.0-alpha</span>
        </div>
      </div>

      {/* Search */}
      <div className="flex items-center gap-2 bg-dr-bg2 border border-dr-bd2 rounded-sm px-3 py-1.5 flex-1 max-w-xs group focus-within:border-dr-g4 transition-colors">
        <Search size={10} className="text-dr-t4 group-focus-within:text-dr-green transition-colors flex-shrink-0" />
        <input
          value={search}
          onChange={e => setSearch(e.target.value)}
          placeholder="buscar proyecto... (Ctrl+K)"
          className="bg-transparent text-[10px] font-mono text-dr-t1 placeholder-dr-t4 outline-none w-full tracking-wide"
        />
        {search && (
          <button onClick={() => setSearch('')} className="text-dr-t4 hover:text-dr-t1 text-[10px]">✕</button>
        )}
      </div>

      {/* Right */}
      <div className="ml-auto flex items-center gap-4">
        <div className="flex items-center gap-1.5 text-dr-amber border border-amber-900/40 bg-amber-950/20 px-2.5 py-1 rounded-sm">
          <Zap size={9} />
          <span className="text-[9px] font-mono tracking-wide">{xp} XP</span>
        </div>
        <div className="flex items-center gap-1.5">
          <span className="w-1.5 h-1.5 rounded-full bg-dr-green animate-pulse-dot" />
          <span className="text-[8px] font-mono text-dr-g3 tracking-widest">ONLINE</span>
        </div>
        <span className="text-[8px] font-mono text-dr-t4 tracking-wide">{time}</span>
      </div>
    </header>
  )
}

function Logo() {
  return (
    <svg width="22" height="22" viewBox="0 0 22 22" fill="none">
      <polygon points="11,1.5 20,6.5 20,15.5 11,20.5 2,15.5 2,6.5" stroke="#00e536" strokeWidth="1.1" fill="none" />
      <polygon points="11,5.5 16.5,8.75 16.5,13.25 11,16.5 5.5,13.25 5.5,8.75" stroke="#007a1c" strokeWidth=".7" fill="none" />
      <circle cx="11" cy="11" r="2" fill="#00e536" />
    </svg>
  )
}
