import { useStore } from '../../store/useStore'
import { ProjectCard } from '../kanban/ProjectCard'

export function GridView() {
  const { getVisible } = useStore()
  const visible = getVisible()

  return (
    <div className="flex-1 overflow-y-auto p-3">
      {visible.length === 0 ? (
        <div className="flex items-center justify-center h-32 text-[10px] font-mono text-dr-t4 tracking-wider">
          SIN RESULTADOS
        </div>
      ) : (
        <div className="grid gap-2" style={{ gridTemplateColumns: 'repeat(auto-fill, minmax(220px, 1fr))' }}>
          {visible.map(p => <ProjectCard key={p.id} project={p} />)}
        </div>
      )}
    </div>
  )
}
