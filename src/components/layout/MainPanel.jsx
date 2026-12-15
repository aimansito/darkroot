import clsx from 'clsx'
import { useStore } from '../../store/useStore'
import { KanbanView } from '../kanban/KanbanView'
import { ListView }   from '../kanban/ListView'
import { GridView }   from '../kanban/GridView'
import { Button }     from '../ui/Button'

const VIEWS = ['KANBAN', 'LIST', 'GRID']

export function MainPanel() {
  const { view, setView, filter } = useStore()

  return (
    <div className="flex flex-col flex-1 overflow-hidden min-w-0">
      {/* Sub-header */}
      <div className="flex items-center justify-between px-4 py-2.5 border-b border-dr-bd2 bg-dr-bg1 flex-shrink-0">
        <span className="text-[10px] font-mono text-dr-t3 tracking-wide">
          <span className="text-dr-green">~/</span>darkroot
          <span className="text-dr-green">/</span>
          {filter.startsWith('cat:') ? filter.slice(4) : filter}
        </span>
        <div className="flex gap-1">
          {VIEWS.map(v => (
            <Button
              key={v}
              variant={view === v.toLowerCase() ? 'primary' : 'default'}
              size="xs"
              onClick={() => setView(v.toLowerCase())}
            >
              {v}
            </Button>
          ))}
        </div>
      </div>

      {/* Views */}
      {view === 'kanban' && <KanbanView />}
      {view === 'list'   && <ListView />}
      {view === 'grid'   && <GridView />}
    </div>
  )
}
