import { useStore } from '../../store/useStore'
import { useClock } from '../../hooks/useClock'

export function Statusbar() {
  const { selectedId, projects, filter, getStats } = useStore()
  const { total, done, wip } = getStats()
  const time = useClock()
  const sel = selectedId ? projects.find(p => p.id === selectedId) : null

  return (
    <footer className="h-7 bg-dr-bg2 border-t border-dr-bd3 flex items-center px-4 gap-5 flex-shrink-0">
      <SbItem dot="bg-dr-green" text="DARKROOT ACTIVE" highlight />
      <SbItem dot="bg-dr-t3" text={`${total} MÓDULOS`} />
      <SbItem dot="bg-dr-amber" text={`${wip} EN PROGRESO`} />
      <SbItem dot="bg-dr-green" text={`${done} COMPLETADOS`} />
      {sel && (
        <SbItem dot="bg-blue-400" text={`SEL #${sel.id} — ${sel.title.slice(0, 32)}`} />
      )}
      <div className="ml-auto flex items-center gap-5">
        <span className="text-[8px] font-mono text-dr-t2 tracking-wide font-medium">
          FILTER: <span className="text-dr-green">{filter.toUpperCase()}</span>
        </span>
        <span className="text-[8px] font-mono text-dr-t2 tracking-wide">{time}</span>
      </div>
    </footer>
  )
}

function SbItem({ dot, text, highlight }) {
  return (
    <div className="flex items-center gap-1.5">
      <span className={`w-1.5 h-1.5 rounded-full ${dot}`} />
      <span className={`text-[8px] font-mono tracking-wide ${highlight ? 'text-dr-t1 font-semibold' : 'text-dr-t2'}`}>{text}</span>
    </div>
  )
}
