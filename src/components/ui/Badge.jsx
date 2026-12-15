import clsx from 'clsx'

const LEVEL = {
  beginner:     'bg-dr-g5 text-dr-g2 border border-dr-g4',
  intermediate: 'bg-amber-950/40 text-amber-400 border border-amber-900/60',
  advanced:     'bg-red-950/40 text-red-400 border border-red-900/60',
}
const LEVEL_LABEL = { beginner: 'PRINCIPIANTE', intermediate: 'INTERMEDIO', advanced: 'AVANZADO' }

export function LevelBadge({ level }) {
  return (
    <span className={clsx('text-[9px] px-2 py-0.5 rounded-sm font-mono tracking-widest', LEVEL[level])}>
      {LEVEL_LABEL[level]}
    </span>
  )
}

export function Tag({ children }) {
  return (
    <span className="text-[8px] px-1.5 py-0.5 rounded-sm bg-dr-bg4 text-dr-t3 border border-dr-bd2 font-mono tracking-wide">
      {children}
    </span>
  )
}

export function StatusBadge({ status }) {
  const map = {
    pending: 'bg-dr-bg3 text-dr-t4',
    wip:     'bg-amber-950/40 text-amber-400',
    done:    'bg-dr-g5 text-dr-g3',
  }
  const label = { pending: 'PENDING', wip: 'WIP', done: 'DONE' }
  return (
    <span className={clsx('text-[8px] px-2 py-0.5 rounded-sm font-mono tracking-widest', map[status])}>
      {label[status]}
    </span>
  )
}
