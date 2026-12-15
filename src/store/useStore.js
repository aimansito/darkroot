import { create } from 'zustand'
import { persist } from 'zustand/middleware'
import { PROJECTS } from '../data/projects'

export const useStore = create(
  persist(
    (set, get) => ({
      projects: PROJECTS,
      wip: [],
      done: [],
      selectedId: null,
      filter: 'all',
      view: 'kanban',
      rmTab: 'overview',
      search: '',
      readmeOpen: false,
      notes: {},
      checks: {},

      // ── Project status ──────────────────────────────
      statusOf: (id) => {
        const { done, wip } = get()
        if (done.includes(id)) return 'done'
        if (wip.includes(id)) return 'wip'
        return 'pending'
      },

      cycleStatus: (id) => set((s) => {
        const status = s.done.includes(id) ? 'done' : s.wip.includes(id) ? 'wip' : 'pending'
        if (status === 'done') return { done: s.done.filter(x => x !== id), wip: s.wip.filter(x => x !== id) }
        if (status === 'wip')  return { done: [...s.done, id], wip: s.wip.filter(x => x !== id) }
        return { wip: [...s.wip, id] }
      }),

      // ── Selection ───────────────────────────────────
      selectProject: (id) => set({ selectedId: id, readmeOpen: true, rmTab: 'overview' }),
      closeReadme: () => set({ selectedId: null, readmeOpen: false }),

      // ── Filters & view ──────────────────────────────
      setFilter: (filter) => set({ filter }),
      setView: (view) => set({ view }),
      setRmTab: (rmTab) => set({ rmTab }),
      setSearch: (search) => set({ search }),

      // ── Notes & checks ──────────────────────────────
      setNote: (id, text) => set((s) => ({ notes: { ...s.notes, [id]: text } })),
      toggleCheck: (id, idx) => set((s) => {
        const key = `${id}-${idx}`
        return { checks: { ...s.checks, [key]: !s.checks[key] } }
      }),

      // ── Add project ─────────────────────────────────
      addProject: (data) => set((s) => {
        const id = Math.max(0, ...s.projects.map(p => p.id)) + 1
        return { projects: [...s.projects, { ...data, id, steps: [], checks: [], usecases: [], term: [], resources: [], xp: 50 }] }
      }),

      // ── Derived ─────────────────────────────────────
      getVisible: () => {
        const { projects, filter, search, statusOf } = get()
        const q = search.toLowerCase().trim()
        return projects.filter(p => {
          const st = statusOf(p.id)
          let match = true
          if (filter === 'beginner' || filter === 'intermediate' || filter === 'advanced') match = p.level === filter
          else if (filter === 'pending' || filter === 'wip' || filter === 'done') match = st === filter
          else if (filter.startsWith('cat:')) match = p.cat === filter.slice(4)
          if (q && match) match = p.title.toLowerCase().includes(q) || p.tags.some(t => t.toLowerCase().includes(q))
          return match
        })
      },

      getStats: () => {
        const { projects, done, wip } = get()
        const xp = projects.filter(p => done.includes(p.id)).reduce((a, p) => a + (p.xp || 50), 0)
        return { total: projects.length, done: done.length, wip: wip.length, xp }
      },
    }),
    {
      name: 'darkroot-v1',
      partialize: (state) => ({
        wip: state.wip,
        done: state.done,
        notes: state.notes,
        checks: state.checks,
        projects: state.projects,
      }),
    }
  )
)
