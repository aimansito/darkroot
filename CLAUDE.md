# DARKROOT — CLAUDE.md

> Este archivo es el contexto completo del proyecto para Claude.
> Léelo antes de tocar cualquier archivo. Contiene arquitectura, convenciones, estado actual y tareas pendientes.

---

## 🧠 ¿Qué es DARKROOT?

Aplicación web en **React 18 + Vite + Tailwind CSS + Zustand** que actúa como roadmap interactivo de ciberseguridad. El usuario gestiona 70+ proyectos organizados en un tablero **Kanban** (pendiente / en progreso / completado), con un panel README lateral por proyecto que incluye descripción, instalación paso a paso, simulación de terminal animada y checklist de verificación.

**Estética:** terminal hacker — fondo negro profundo `#080808`, tipografía `JetBrains Mono`, verde `#00e536` como color primario, paleta oscura `dr-*` definida en `tailwind.config.js`.

---

## 📁 Estructura del proyecto

```
darkroot/
├── index.html
├── vite.config.js
├── tailwind.config.js
├── postcss.config.js
├── package.json
├── README.md
├── CLAUDE.md                        ← este archivo
├── public/
│   └── favicon.svg
└── src/
    ├── main.jsx                     ← entry point React
    ├── App.jsx                      ← root: layout + modal + shortcuts
    ├── index.css                    ← Tailwind base + clases custom (.scanline, .glow-green, .card-hover)
    │
    ├── data/
    │   └── projects.js              ← Array PROJECTS[] + Array CATEGORIES[]
    │
    ├── store/
    │   └── useStore.js              ← Zustand store con persist middleware
    │
    ├── hooks/
    │   ├── useClock.js              ← tick cada segundo → string HH:MM:SS
    │   └── useTerminal.js           ← anima líneas de terminal con delay configurable
    │
    └── components/
        ├── ui/
        │   ├── Badge.jsx            ← LevelBadge, Tag, StatusBadge
        │   ├── Button.jsx           ← variantes: default | primary | ghost | danger
        │   ├── CodeBlock.jsx        ← pre con botón copy (clipboard API)
        │   └── Terminal.jsx         ← simulación animada + botón "ejecutar"
        │
        ├── layout/
        │   ├── Topbar.jsx           ← logo + search input (Ctrl+K) + XP + online badge + clock
        │   ├── Sidebar.jsx          ← filtros por nivel/estado/categoría + progress + stats
        │   ├── MainPanel.jsx        ← sub-header breadcrumb + switcher de vistas
        │   └── Statusbar.jsx        ← barra inferior: estado global + selección + hora
        │
        ├── kanban/
        │   ├── KanbanView.jsx       ← 3 columnas (pending/wip/done) usando KanbanColumn
        │   ├── KanbanColumn.jsx     ← columna individual con header + cards + empty state
        │   ├── ProjectCard.jsx      ← card clicable: num, título, tags, barra de progreso
        │   ├── ListView.jsx         ← vista tabla: #, título, nivel, estado, categoría
        │   └── GridView.jsx         ← grid auto-fill de ProjectCards
        │
        ├── readme/
        │   └── ReadmePanel.jsx      ← panel derecho, 4 tabs: Overview|Install|Usage|Verify
        │                               Subcomponentes internos: OverviewTab, InstallTab,
        │                               UsageTab, VerifyTab, Section
        │
        └── modals/
            └── AddProjectModal.jsx  ← formulario para añadir proyectos (título, nivel, cat,
                                        desc, tools, install, tags)
```

---

## 🗃️ Store — useStore.js (Zustand)

```js
// Estado persistido en localStorage key: 'darkroot-v1'
{
  projects: Project[],   // array completo (inicial = PROJECTS de data/projects.js)
  wip: number[],         // IDs de proyectos en progreso
  done: number[],        // IDs de proyectos completados
  selectedId: number|null,
  filter: string,        // 'all' | 'beginner' | 'intermediate' | 'advanced' |
                         // 'pending' | 'wip' | 'done' | 'cat:<id>'
  view: 'kanban'|'list'|'grid',
  rmTab: 'overview'|'install'|'usage'|'verify',
  search: string,
  readmeOpen: boolean,
  notes: { [projectId]: string },
  checks: { ['{id}-{idx}']: boolean },
}

// Acciones
statusOf(id)            → 'pending'|'wip'|'done'
cycleStatus(id)         → pending→wip→done→pending
selectProject(id)       → abre ReadmePanel con ese proyecto
closeReadme()           → cierra ReadmePanel
setFilter(filter)
setView(view)
setRmTab(tab)
setSearch(query)
setNote(id, text)
toggleCheck(id, idx)
addProject(data)        → añade al array projects[] con id autoincremental
getVisible()            → filtra projects[] según filter + search
getStats()              → { total, done, wip, xp }
```

---

## 🧩 Esquema de datos — Project

```js
{
  id: number,            // autoincremental, único
  title: string,         // nombre del proyecto
  level: 'beginner'|'intermediate'|'advanced',
  cat: string,           // id de CATEGORIES: 'redes'|'malware'|'cripto'|'web'|
                         //   'forense'|'wifi'|'iot'|'cloud'|'re'|'social'
  tags: string[],        // etiquetas libres para búsqueda
  xp: number,            // puntos al completar (50–200 según dificultad)
  desc: string,          // descripción del proyecto (2-3 frases)
  problem: string,       // problema concreto que resuelve
  tools: string[],       // herramientas principales
  install: string,       // comando(s) de instalación rápida (multilinea)
  steps: [               // pasos detallados para la pestaña INSTALL
    { title, desc, code }
  ],
  checks: string[],      // items del checklist de verificación
  usecases: string[],    // casos de uso (3-5 items)
  term: [                // líneas para la simulación de terminal
    { cls: 'dim'|'ok'|'warn'|'err', text: string }
  ],
  resources: [           // enlaces a documentación
    { name: string, url: string }
  ],
}
```

---

## 🎨 Paleta de colores (tailwind.config.js)

```js
dr: {
  bg:    '#080808',   // fondo principal
  bg1:   '#0d0d0d',   // topbar, sidebar, readme panel
  bg2:   '#111111',   // cards, inputs
  bg3:   '#161616',   // hover de cards
  bg4:   '#1c1c1c',   // barras de progreso vacías
  bg5:   '#222222',
  bd:    '#1a1a1a',   // bordes más sutiles
  bd2:   '#202020',   // bordes estándar
  bd3:   '#2c2c2c',   // bordes hover/focus
  green: '#00e536',   // color primario — verde terminal
  g2:    '#00b82b',   // verde código en terminal
  g3:    '#007a1c',   // verde apagado (labels, secciones)
  g4:    '#003d0e',   // verde muy oscuro (bordes activos)
  g5:    '#001806',   // verde casi negro (fondos activos)
  amber: '#f0a500',   // color WIP / advertencias
  red:   '#e03535',   // color error / nivel avanzado
  blue:  '#3b9eff',   // color informativo
  t1:    '#e8e8e8',   // texto principal
  t2:    '#a0a0a0',   // texto secundario
  t3:    '#606060',   // texto terciario / labels
  t4:    '#303030',   // texto muy apagado / placeholders
}
```

---

## 📐 Convenciones de código

### Componentes
- Todos los componentes son **functional components** con hooks.
- Imports siempre en este orden: React → librerías externas → store → hooks → otros componentes → utils.
- Clases Tailwind con `clsx()` para condicionales — nunca template literals para clases.
- Subcomponentes de un solo archivo (ej: `OverviewTab` dentro de `ReadmePanel.jsx`) cuando solo se usan en ese contexto.

### Estilos
- Usar siempre `font-mono` + `tracking-wide/wider/widest` para textos.
- Tamaños de texto frecuentes: `text-[8px]`, `text-[9px]`, `text-[9.5px]`, `text-[10px]`, `text-[11px]`.
- Bordes: siempre `rounded-sm` (nunca `rounded-lg` — rompe la estética terminal).
- Transiciones: `transition-all duration-100` o `duration-150` — rápidas.
- Hover sobre cards: clase `.card-hover` de `index.css`.

### Store
- Toda la lógica de negocio va en el store, no en los componentes.
- Los componentes solo llaman acciones del store y renderizan.
- `getVisible()` y `getStats()` son funciones derivadas (no estado) — se recalculan al llamarlas.

---

## ✅ Estado actual — Lo que está implementado

- [x] Topbar con logo animado (flicker), búsqueda (Ctrl+K), XP, badge online, reloj
- [x] Sidebar con filtros nivel/estado/categoría, barra de progreso global, stats (wip/done/xp)
- [x] Kanban con 3 columnas funcionales (pending/wip/done)
- [x] Vista Lista con tabla
- [x] Vista Grid con cards
- [x] ProjectCard con estado visual (borde lateral colored, barra de progreso)
- [x] ReadmePanel con 4 pestañas:
  - [x] Overview: descripción, problema, tools, casos de uso, recursos
  - [x] Install: instalación rápida + pasos detallados con CodeBlock
  - [x] Usage: simulación de terminal animada + casos de uso
  - [x] Verify: checklist interactivo + notas de texto libre
- [x] Botón ciclar estado (pending→wip→done→pending) en ReadmePanel
- [x] Modal añadir proyecto con formulario completo
- [x] Persistencia completa en localStorage (Zustand persist)
- [x] 20 proyectos iniciales (2 por cada una de las 10 categorías)
- [x] Shortcut Ctrl+K para búsqueda
- [x] Statusbar inferior con info contextual
- [x] Efecto scanlines + animación flicker en logo
- [x] Scrollbars customizados

---

## 🔲 TODO — Lo que falta implementar

### 🔴 Prioridad ALTA

#### 1. Los 50 proyectos restantes
- Actualmente hay 20/70. Faltan 50 en `src/data/projects.js`.
- Distribución: 25 principiante, 25 intermedio, 20 avanzado (según la imagen original).
- Cada proyecto necesita: `title, level, cat, tags, xp, desc, problem, tools, install, steps[], checks[], usecases[], term[], resources[]`.

#### 2. Drag & drop en Kanban
- Mover cards entre columnas arrastrando.
- Librería recomendada: `@dnd-kit/core` + `@dnd-kit/sortable`.
- Al soltar en columna distinta → `cycleStatus` hasta llegar al estado correcto.

#### 3. Sistema de notificaciones (toast)
- Actualmente no hay feedback visual al marcar proyectos o guardar notas.
- Implementar un `useToast` hook + componente `Toast` en esquina inferior izquierda.
- Librería: `sonner` (muy ligero) o implementación propia con Zustand.

#### 4. Detalle completo de cada proyecto
- El campo `steps[]` de muchos proyectos está vacío o tiene solo 2-3 pasos.
- Cada proyecto debería tener 4-6 pasos bien detallados con código real y funcional.

### 🟡 Prioridad MEDIA

#### 5. Stats / Dashboard page
- Vista `/stats` o tab "STATS" en topbar (ya está el botón pero no hace nada).
- Contenido: gráfico de progreso por categoría (barras horizontales), heatmap de actividad, proyectos completados por nivel, XP timeline.
- Librería: `recharts` (ya compatible con React, sin instalación extra si usas CDN).

#### 6. Sistema de búsqueda mejorado
- La búsqueda actual filtra por `title` y `tags`.
- Mejorar para buscar también en `desc`, `tools`, `checks`, `steps`.
- Añadir **filtros combinados** (nivel + categoría + estado simultáneamente).
- Mostrar contador de resultados junto al breadcrumb.

#### 7. Export / Import de progreso
- Botón "Export" → descarga `darkroot-backup.json` con todo el estado.
- Botón "Import" → carga un JSON y restaura el estado.
- Útil para sincronizar entre dispositivos o hacer backups.

#### 8. Modo "Focus" para un proyecto
- Al hacer doble click en una card → vista expandida a pantalla completa.
- Muestra README completo sin el panel lateral comprimido.
- Shortcut: `F` cuando hay un proyecto seleccionado.

#### 9. Editar proyectos existentes
- Botón "Editar" en el ReadmePanel (pestaña Overview).
- Abre el mismo `AddProjectModal` pero pre-relleno con los datos del proyecto.
- Actualiza el proyecto en el store y persiste.

#### 10. Filtros combinados
- Actualmente solo un filtro activo a la vez.
- Permitir: nivel + categoría simultáneamente.
- Pequeños chips activos en el sub-header mostrando filtros aplicados.

### 🟢 Prioridad BAJA / Mejoras de UX

#### 11. Onboarding / primer uso
- Si `done.length === 0 && wip.length === 0` → mostrar un overlay de bienvenida.
- Explica las 3 columnas, cómo marcar progreso, etc.

#### 12. Atajos de teclado adicionales
```
J / K       → navegar entre proyectos (arriba/abajo en la lista visible)
Enter       → abrir README del proyecto seleccionado
Space       → ciclar estado del proyecto seleccionado
Ctrl+N      → abrir modal de nuevo proyecto
1 / 2 / 3  → cambiar vista (kanban/list/grid)
?           → mostrar panel de ayuda con todos los shortcuts
```

#### 13. Animaciones de transición
- Cuando una card cambia de columna → animación de salida/entrada.
- `framer-motion` sería la opción natural (tiene `AnimatePresence` y `layout` animations).
- Alternativa ligera: CSS transitions con `will-change: transform`.

#### 14. Modo "Roadmap lineal"
- Vista que muestra los proyectos en orden secuencial (1→70) como una timeline vertical.
- Cada proyecto conectado con el siguiente con una línea.
- Útil para ver el progreso de forma narrativa.

#### 15. Integración con IA (ya hay botón en app anterior)
- Botón "Pedir ayuda" en ReadmePanel → abre conversación con el contexto del proyecto.
- Si está en Claude.ai: llama `sendPrompt()` con el contexto del proyecto.
- Si está en local: abre una URL o muestra el prompt para copiar.

#### 16. Temas / variantes de color
- Tema base: verde terminal (actual).
- Tema alternativo: ámbar (estilo pantalla de fósforo vintage).
- Tema alternativo: azul (estilo matrix/cyberpunk).
- Guardar preferencia en localStorage.

#### 17. PWA — installable app
- Añadir `vite-plugin-pwa` con un service worker básico.
- `manifest.json` con icono, nombre, color de tema.
- Permite instalar DARKROOT como app de escritorio desde el navegador.

---

## 📦 Dependencias a instalar (no incluidas aún)

```bash
# Drag & drop
npm install @dnd-kit/core @dnd-kit/sortable @dnd-kit/utilities

# Animaciones
npm install framer-motion

# Toasts
npm install sonner

# Gráficos (Stats page)
npm install recharts

# Routing (si añades páginas /stats, /focus/:id, etc.)
npm install react-router-dom

# PWA
npm install -D vite-plugin-pwa
```

---

## 🔧 Bugs conocidos / cosas a vigilar

1. **`getVisible()` y `getStats()` no son selectores reactivos** — son funciones que llaman a `get()` internamente. Si el componente no está suscrito a las partes correctas del store, puede no re-renderizar. Solución: usar `useStore(state => state.getVisible())` siempre dentro del componente, no fuera.

2. **`persist` middleware de Zustand** — la clave es `'darkroot-v1'`. Si cambias la estructura del store (añades/quitas campos), incrementa la versión (`'darkroot-v2'`) y añade `migrate` para no romper sesiones antiguas.

3. **CodeBlock y clipboard API** — `navigator.clipboard.writeText()` solo funciona en HTTPS o localhost. En otros entornos fallará silenciosamente (ya hay try/catch).

4. **Terminal animation timers** — el hook `useTerminal` limpia los timers en el cleanup del useEffect. Si el componente se desmonta mientras anima, los timers se cancelan correctamente.

5. **Tailwind JIT y clases dinámicas** — no construyas clases Tailwind con string interpolation (`text-${color}-400`) porque JIT no las detecta. Define siempre las clases completas en el código o en un objeto de lookup (ver `Badge.jsx` como referencia).

6. **ReadmePanel width fija** — está en `w-[320px]`. En pantallas < 1024px puede quedar apretado. Pendiente: hacer responsive o añadir un toggle para ocultarlo.

---

## 🗺️ Cómo añadir un proyecto nuevo a `projects.js`

Copia esta plantilla y rellena todos los campos:

```js
{
  id: 21,                          // siguiente ID disponible
  title: 'Nombre del proyecto',
  level: 'beginner',               // beginner | intermediate | advanced
  cat: 'redes',                    // ver CATEGORIES en projects.js
  tags: ['redes', 'Python'],       // etiquetas libres
  xp: 80,                          // 50-80 beginner, 90-130 intermediate, 140-200 advanced
  desc: 'Descripción en 2-3 frases claras.',
  problem: 'El problema concreto que resuelve este proyecto.',
  tools: ['Herramienta1', 'Herramienta2'],
  install: `comando de instalación\nmultilinea si es necesario`,
  steps: [
    { title: 'Paso 1', desc: 'Descripción breve.', code: 'comando aquí' },
    { title: 'Paso 2', desc: 'Descripción breve.', code: 'otro comando' },
  ],
  checks: [
    'comando --version  →  resultado esperado',
    'segunda verificación',
  ],
  usecases: [
    'Caso de uso 1',
    'Caso de uso 2',
  ],
  term: [
    { cls: 'dim',  text: '[*] Arrancando herramienta...' },
    { cls: 'ok',   text: '[+] Resultado positivo' },
    { cls: 'warn', text: '[!] Advertencia o hallazgo' },
    { cls: 'err',  text: '[✗] Error de ejemplo' },
  ],
  resources: [
    { name: 'Documentación oficial', url: 'https://...' },
  ],
},
```

---

## 🧪 Scripts disponibles

```bash
npm run dev      # desarrollo con HMR en localhost:5173
npm run build    # build de producción en dist/
npm run preview  # previsualizar build de producción
```

---

## 💡 Prompts útiles para Claude

Para pedir proyectos nuevos:
> "Añade 5 proyectos de nivel intermedio en la categoría 'cloud' a `src/data/projects.js` siguiendo exactamente la estructura definida en CLAUDE.md. Incluye pasos reales, comandos funcionales y simulación de terminal."

Para pedir features:
> "Implementa drag & drop en `KanbanView.jsx` usando `@dnd-kit/core`. Al soltar una card en una columna distinta, llama a `cycleStatus` del store hasta que el status coincida con la columna destino. Mantén la estética y las clases Tailwind del proyecto."

Para pedir correcciones:
> "En `ReadmePanel.jsx`, el checklist de la pestaña Verify no persiste al cambiar de proyecto y volver. Revisa cómo se usa `toggleCheck` y `checks` del store y corrige el bug."
