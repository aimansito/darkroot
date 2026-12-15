import { useState, useEffect } from 'react'
import { Plus } from 'lucide-react'
import { Topbar }          from './components/layout/Topbar'
import { Sidebar }         from './components/layout/Sidebar'
import { MainPanel }       from './components/layout/MainPanel'
import { Statusbar }       from './components/layout/Statusbar'
import { ReadmePanel }     from './components/readme/ReadmePanel'
import { AddProjectModal } from './components/modals/AddProjectModal'
import { useStore }        from './store/useStore'

export default function App() {
  const [addOpen, setAddOpen] = useState(false)
  const { setSearch } = useStore()

  // Ctrl+K → focus search (handled in Topbar via native focus)
  useEffect(() => {
    const handler = (e) => {
      if ((e.ctrlKey || e.metaKey) && e.key === 'k') {
        e.preventDefault()
        document.querySelector('input[placeholder*="buscar"]')?.focus()
      }
      if (e.key === 'Escape') setSearch('')
    }
    window.addEventListener('keydown', handler)
    return () => window.removeEventListener('keydown', handler)
  }, [])

  return (
    <div className="flex flex-col h-screen overflow-hidden bg-dr-bg">
      {/* Scanline overlay */}
      <div className="fixed inset-0 scanline pointer-events-none z-50 opacity-40" />

      <Topbar />

      <div className="flex flex-1 overflow-hidden">
        <Sidebar />
        <MainPanel />
        <ReadmePanel />
      </div>

      <Statusbar />

      {/* FAB — Add project */}
      <button
        onClick={() => setAddOpen(true)}
        className="fixed bottom-10 right-6 z-40 flex items-center gap-2 px-4 py-2 bg-dr-bg2 border border-dr-g4 text-dr-green text-[10px] font-mono tracking-widest rounded-sm hover:bg-dr-g5 transition-all shadow-lg"
      >
        <Plus size={12} />
        AÑADIR PROYECTO
      </button>

      <AddProjectModal open={addOpen} onClose={() => setAddOpen(false)} />
    </div>
  )
}
