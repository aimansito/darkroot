import { useStore } from '../../store/useStore'
import { KanbanColumn } from './KanbanColumn'

export function KanbanView() {
  const { getVisible, statusOf } = useStore()
  const visible = getVisible()

  const byStatus = (s) => visible.filter(p => statusOf(p.id) === s)

  return (
    <div className="flex flex-1 overflow-hidden">
      <KanbanColumn status="pending" projects={byStatus('pending')} />
      <KanbanColumn status="wip"     projects={byStatus('wip')} />
      <KanbanColumn status="done"    projects={byStatus('done')} />
    </div>
  )
}
