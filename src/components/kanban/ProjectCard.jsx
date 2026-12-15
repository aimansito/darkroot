import clsx from 'clsx'
import { LevelBadge, Tag } from '../ui/Badge'
import { useStore } from '../../store/useStore'

export function ProjectCard({ project, compact = false }) {
  const { selectedId, selectProject, statusOf } = useStore()
  const status = statusOf(project.id)
  const selected = selectedId === project.id

  return (
    <div
      onClick={() => selectProject(project.id)}
      className={clsx(
        'bg-dr-bg2 border rounded-sm cursor-pointer transition-all duration-150 group',
        'card-hover',
        selected
          ? 'border-dr-green bg-dr-bg3'
          : 'border-dr-bd2',
        status === 'wip'  && 'border-l-2 border-l-dr-amber',
        status === 'done' && 'border-l-2 border-l-dr-green opacity-60',
      )}
    >
      <div className={clsx('p-2.5', compact && 'p-2')}>
        <div className="text-[8px] text-dr-t4 font-mono tracking-wide mb-1">
          #{String(project.id).padStart(2, '0')} · {project.cat.toUpperCase()}
        </div>
        <div className={clsx(
          'font-mono text-dr-t1 leading-snug mb-2',
          compact ? 'text-[9px]' : 'text-[10px]'
        )}>
          {project.title}
        </div>
        <div className="flex flex-wrap gap-1">
          <LevelBadge level={project.level} />
          {project.tags.slice(0, 2).map(t => <Tag key={t}>{t}</Tag>)}
        </div>

        {/* progress bar */}
        {(status === 'wip' || status === 'done') && (
          <div className="mt-2 h-px bg-dr-bg4 rounded-full overflow-hidden">
            <div
              className={clsx('h-full rounded-full transition-all duration-500',
                status === 'done' ? 'bg-dr-green' : 'bg-dr-amber'
              )}
              style={{ width: status === 'done' ? '100%' : '50%' }}
            />
          </div>
        )}
      </div>
    </div>
  )
}
