import clsx from 'clsx'
import { useStore } from '../../store/useStore'
import { CATEGORIES } from '../../data/projects'
import { Network, Bug, Lock, Globe, Search, Wifi, Cpu, Cloud, Binary, Users } from 'lucide-react'

const ICON_MAP = { Network, Bug, Lock, Globe, Search, Wifi, Cpu, Cloud, Binary, Users }

const LEVELS = [
  { id: 'all', label: 'ALL PROJECTS', dot: 'bg-dr-green' },
  { id: 'beginner', label: 'PRINCIPIANTE', dot: 'bg-dr-green' },
  { id: 'intermediate', label: 'INTERMEDIO', dot: 'bg-dr-amber' },
  { id: 'advanced', label: 'AVANZADO', dot: 'bg-dr-red' },
]
const STATUS = [
  { id: 'pending', label: 'PENDIENTE', dot: 'bg-dr-t4' },
  { id: 'wip', label: 'EN PROGRESO', dot: 'bg-dr-amber' },
  { id: 'done', label: 'COMPLETADO', dot: 'bg-dr-green' },
]

export function Sidebar({ collapsed, onToggle }) {
  const { filter, setFilter, projects, done, wip, getStats } = useStore()
  const { total, done: doneCount, xp } = getStats()
  const pct = total ? Math.round((doneCount / total) * 100) : 0

  const count = (pred) => projects.filter(pred).length

  return (
    <>
      {/* Mobile overlay */}
      {!collapsed && (
        <div className="fixed inset-0 bg-black/60 z-20 lg:hidden" onClick={onToggle} />
      )}

      <aside className={clsx(
        'bg-dr-bg1 border-r border-dr-bd2 flex flex-col flex-shrink-0 overflow-y-auto z-30 transition-all duration-200',
        'fixed lg:relative inset-y-0 left-0',
        collapsed ? '-translate-x-full lg:translate-x-0 lg:w-48' : 'translate-x-0 w-56 lg:w-48',
      )}>

        <SbGroup label="NIVEL" />
        {LEVELS.map(l => (
          <SbItem
            key={l.id}
            active={filter === l.id}
            onClick={() => { setFilter(l.id); if (window.innerWidth < 1024) onToggle?.() }}
            dot={l.dot}
            label={l.label}
            count={l.id === 'all' ? total : count(p => p.level === l.id)}
          />
        ))}

        <SbGroup label="ESTADO" />
        {STATUS.map(s => (
          <SbItem
            key={s.id}
            active={filter === s.id}
            onClick={() => { setFilter(s.id); if (window.innerWidth < 1024) onToggle?.() }}
            dot={s.dot}
            label={s.label}
            count={s.id === 'pending' ? count(p => !done.includes(p.id) && !wip.includes(p.id)) : s.id === 'wip' ? wip.length : done.length}
          />
        ))}

        <SbGroup label="CATEGORÍA" />
        {CATEGORIES.map(c => {
          const Icon = ICON_MAP[c.icon]
          return (
            <SbItem
              key={c.id}
              active={filter === `cat:${c.id}`}
              onClick={() => { setFilter(`cat:${c.id}`); if (window.innerWidth < 1024) onToggle?.() }}
              dot={c.dot}
              label={c.label.toUpperCase()}
              count={count(p => p.cat === c.id)}
              icon={Icon ? <Icon size={10} className="flex-shrink-0 opacity-70" /> : null}
            />
          )
        })}

        {/* Progress */}
        <div className="mt-auto p-3.5 border-t border-dr-bd2 flex-shrink-0">
          <p className="text-[8px] text-dr-t3 tracking-[.14em] mb-2 font-semibold">PROGRESO GLOBAL</p>
          <div className="h-1 bg-dr-bg4 rounded-full overflow-hidden">
            <div
              className="h-full bg-gradient-to-r from-dr-green to-dr-g2 rounded-full transition-all duration-500"
              style={{ width: `${pct}%` }}
            />
          </div>
          <div className="flex justify-between mt-1.5">
            <span className="text-[9px] text-dr-t2 font-mono font-medium">{doneCount} / {total}</span>
            <span className="text-[9px] text-dr-green font-mono font-semibold">{pct}%</span>
          </div>
          <div className="grid grid-cols-3 gap-1.5 mt-3">
            <StatBox label="WIP" value={wip.length} color="text-dr-amber" />
            <StatBox label="DONE" value={doneCount} color="text-dr-green" />
            <StatBox label="XP" value={xp} color="text-dr-t1" />
          </div>
        </div>
      </aside>
    </>
  )
}

function SbGroup({ label }) {
  return (
    <div className="px-3.5 pt-3 pb-1.5 text-[7.5px] text-dr-t3 tracking-[.2em] border-b border-dr-bd sticky top-0 bg-dr-bg1 z-10 font-semibold">
      {label}
    </div>
  )
}

function SbItem({ active, onClick, dot, label, count, icon }) {
  return (
    <button
      onClick={onClick}
      className={clsx(
        'flex items-center gap-2 px-3.5 py-2 text-left w-full border-l-2 transition-all duration-100',
        'text-[9.5px] font-mono tracking-[.04em]',
        active
          ? 'border-dr-green text-dr-green bg-dr-g5'
          : 'border-transparent text-dr-t3 hover:text-dr-t1 hover:bg-dr-bg2 hover:border-dr-g3'
      )}
    >
      {icon || <span className={clsx('w-1.5 h-1.5 rounded-full flex-shrink-0', dot)} />}
      <span className="flex-1 text-left truncate">{label}</span>
      <span className={clsx(
        'text-[8px] px-1.5 py-0.5 rounded-sm min-w-[20px] text-center font-semibold',
        active ? 'text-dr-g2 bg-dr-g5' : 'text-dr-t3 bg-dr-bg3'
      )}>{count}</span>
    </button>
  )
}

function StatBox({ label, value, color }) {
  return (
    <div className="bg-dr-bg2 border border-dr-bd3 rounded-sm p-1.5 text-center">
      <div className={clsx('text-sm font-mono font-bold leading-none', color)}>{value}</div>
      <div className="text-[6.5px] text-dr-t3 tracking-widest mt-1 font-semibold">{label}</div>
    </div>
  )
}
