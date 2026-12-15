import clsx from 'clsx'
import { ProjectCard } from './ProjectCard'

const CONFIG = {
  pending: { dot: 'bg-dr-t4',    label: 'PENDIENTE',   cntCls: 'bg-dr-bg3 text-dr-t4' },
  wip:     { dot: 'bg-dr-amber', label: 'EN PROGRESO', cntCls: 'bg-amber-950/40 text-dr-amber' },
  done:    { dot: 'bg-dr-green', label: 'COMPLETADO',  cntCls: 'bg-dr-g5 text-dr-g3' },
}

export function KanbanColumn({ status, projects }) {
  const cfg = CONFIG[status]

  return (
    <div className="flex-1 min-w-[190px] flex flex-col border-r border-dr-bd2 last:border-r-0">
      {/* Header */}
      <div className="flex items-center gap-2 px-3 py-2.5 border-b border-dr-bd2 bg-dr-bg2 flex-shrink-0">
        <span className={clsx('w-1.5 h-1.5 rounded-full flex-shrink-0', cfg.dot)} />
        <span className="text-[9px] font-mono font-semibold tracking-[.18em] flex-1 text-dr-t3">
          {cfg.label}
        </span>
        <span className={clsx('text-[8px] font-mono px-2 py-0.5 rounded-sm min-w-[24px] text-center', cfg.cntCls)}>
          {projects.length}
        </span>
      </div>

      {/* Cards */}
      <div className="flex-1 overflow-y-auto p-2 flex flex-col gap-1.5">
        {projects.length === 0 ? (
          <EmptyState status={status} />
        ) : (
          projects.map(p => <ProjectCard key={p.id} project={p} />)
        )}
      </div>
    </div>
  )
}

function EmptyState({ status }) {
  const msg = {
    pending: 'Sin proyectos pendientes',
    wip:     'Ninguno en progreso',
    done:    'Ninguno completado aún',
  }
  return (
    <div className="flex flex-col items-center justify-center flex-1 gap-2 py-8 text-dr-t4">
      <svg width="28" height="28" viewBox="0 0 28 28" fill="none">
        <rect x="4" y="4" width="20" height="20" rx="2" stroke="#303030" strokeWidth="1" />
        <line x1="9" y1="10" x2="19" y2="10" stroke="#303030" strokeWidth="1" />
        <line x1="9" y1="14" x2="15" y2="14" stroke="#303030" strokeWidth="1" />
      </svg>
      <p className="text-[8px] font-mono tracking-wider text-center leading-relaxed">{msg[status]}</p>
    </div>
  )
}
