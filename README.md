# DARKROOT — Cybersecurity Roadmap

> Terminal hacker app para gestionar tu roadmap de ciberseguridad. 70 proyectos organizados en kanban, con READMEs detallados, simulaciones de terminal y seguimiento de progreso.

## Stack

- **React 18** + Vite
- **Zustand** — estado global con persistencia en localStorage
- **Tailwind CSS 3** — diseño terminal hacker personalizado
- **Lucide React** — iconos

## Instalación

```bash
npm install
npm run dev
```

Abre http://localhost:5173

## Build para producción

```bash
npm run build
npm run preview
```

## Estructura

```
src/
├── components/
│   ├── ui/          # Badge, Button, CodeBlock, Terminal
│   ├── layout/      # Topbar, Sidebar, MainPanel, Statusbar
│   ├── kanban/      # KanbanView, ListView, GridView, ProjectCard, KanbanColumn
│   ├── readme/      # ReadmePanel (4 pestañas: Overview, Install, Usage, Verify)
│   └── modals/      # AddProjectModal
├── data/
│   └── projects.js  # 20 proyectos iniciales (2 por categoría)
├── hooks/
│   ├── useClock.js
│   └── useTerminal.js
├── store/
│   └── useStore.js  # Zustand store con persistencia
├── App.jsx
├── main.jsx
└── index.css
```

## Añadir proyectos

Pulsa el botón **+ AÑADIR PROYECTO** (esquina inferior derecha) o edita directamente `src/data/projects.js`.

Cada proyecto tiene:
- `title`, `level`, `cat`, `tags`, `xp`
- `desc`, `problem`, `tools`
- `install` — comando de instalación rápida
- `steps[]` — pasos detallados con código
- `checks[]` — checklist de verificación
- `usecases[]` — casos de uso
- `term[]` — líneas de simulación de terminal
- `resources[]` — enlaces a documentación

## Shortcuts

| Shortcut | Acción |
|----------|--------|
| `Ctrl+K` | Enfocar búsqueda |
| `Esc`    | Limpiar búsqueda / cerrar modal |

## Progreso

El progreso, notas, checks y estado de proyectos se guardan automáticamente en `localStorage` del navegador.
