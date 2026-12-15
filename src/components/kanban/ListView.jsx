import clsx from 'clsx'
import { useStore } from '../../store/useStore'
import { LevelBadge, StatusBadge, Tag } from '../ui/Badge'

export function ListView() {
  const { getVisible, statusOf, selectedId, selectProject } = useStore()
  const visible = getVisible()

  return (
    <div className="flex flex-col flex-1 overflow-hidden">
      {/* Header */}
      <div className="grid font-mono text-[7.5px] text-dr-t4 tracking-widest px-4 py-2 border-b border-dr-bd2 bg-dr-bg2 flex-shrink-0"
        style={{ gridTemplateColumns: '44px 1fr 120px 80px 90px' }}>
        <span>#</span>
        <span>PROYECTO</span>
        <span>NIVEL</span>
        <span>ESTADO</span>
        <span>CATEGORÍA</span>
      </div>

      {/* Rows */}
      <div className="flex-1 overflow-y-auto">
        {visible.length === 0 ? (
          <div className="flex items-center justify-center h-32 text-[10px] font-mono text-dr-t4 tracking-wider">
            SIN RESULTADOS
          </div>
        ) : (
          visible.map(p => (
            <div
              key={p.id}
              onClick={() => selectProject(p.id)}
              className={clsx(
                'grid items-center px-4 py-2.5 border-b border-dr-bd cursor-pointer transition-all duration-100 gap-2',
                'hover:bg-dr-bg2',
                selectedId === p.id && 'bg-dr-g5 border-l-2 border-l-dr-green'
              )}
              style={{ gridTemplateColumns: '44px 1fr 120px 80px 90px' }}
            >
              <span className="text-[8px] font-mono text-dr-t4 tracking-wide">
                #{String(p.id).padStart(2, '0')}
              </span>
              <span className="text-[10px] font-mono text-dr-t1 truncate pr-4">{p.title}</span>
              <LevelBadge level={p.level} />
              <StatusBadge status={statusOf(p.id)} />
              <Tag>{p.cat.toUpperCase()}</Tag>
            </div>
          ))
        )}
      </div>
    </div>
  )
}
