import { useState } from 'react'
import clsx from 'clsx'
import { X, ExternalLink, ChevronRight, Play } from 'lucide-react'
import { useStore } from '../../store/useStore'
import { LevelBadge, Tag } from '../ui/Badge'
import { CodeBlock } from '../ui/CodeBlock'
import { Terminal } from '../ui/Terminal'
import { Button } from '../ui/Button'

const TABS = ['OVERVIEW', 'INSTALL', 'USAGE', 'VERIFY']

export function ReadmePanel() {
  const { selectedId, projects, readmeOpen, closeReadme, rmTab, setRmTab, statusOf, cycleStatus, notes, setNote, checks, toggleCheck } = useStore()
  const project = projects.find(p => p.id === selectedId)

  if (!readmeOpen || !project) return null

  const status = statusOf(project.id)
  const statusBtnLabel = status === 'done' ? '[ MARCAR PENDIENTE ]' : status === 'wip' ? '[ MOVER A COMPLETADO ]' : '[ MOVER A EN PROGRESO ]'

  return (
    <>
      {/* Backdrop overlay */}
      <div className="fixed inset-0 z-40 bg-black/70 backdrop-blur-sm" onClick={closeReadme} />

      {/* Centered panel */}
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-8 pointer-events-none">
        <aside
          className={clsx(
            'w-full max-w-2xl max-h-[90vh] bg-dr-bg1 border border-dr-bd3 rounded-md flex flex-col',
            'shadow-2xl shadow-black/60 pointer-events-auto animate-fade-in',
          )}
          onClick={e => e.stopPropagation()}
        >
          {/* Header */}
          <div className="flex items-center justify-between px-5 py-3.5 border-b border-dr-bd3 flex-shrink-0 bg-dr-bg2 rounded-t-md">
            <div className="flex items-center gap-3">
              <span className="text-[10px] font-mono text-dr-green tracking-[.16em] font-semibold">// README.md</span>
              <span className="text-[10px] font-mono text-dr-t3">#{String(project.id).padStart(2, '0')}</span>
            </div>
            <button
              onClick={closeReadme}
              className="p-1.5 rounded-sm text-dr-t3 hover:text-dr-t1 hover:bg-dr-bg3 border border-transparent hover:border-dr-bd3 transition-all"
              aria-label="Cerrar panel"
            >
              <X size={14} />
            </button>
          </div>

          {/* Tabs */}
          <div className="flex gap-1 px-5 pt-2.5 pb-0 border-b border-dr-bd3 flex-shrink-0 bg-dr-bg1">
            {TABS.map(t => (
              <button
                key={t}
                onClick={() => setRmTab(t.toLowerCase())}
                className={clsx(
                  'text-[9px] font-mono tracking-widest px-3 py-2 border-b-2 transition-all font-medium',
                  rmTab === t.toLowerCase()
                    ? 'border-dr-green text-dr-green'
                    : 'border-transparent text-dr-t3 hover:text-dr-t1'
                )}
              >
                {t}
              </button>
            ))}
          </div>

          {/* Body */}
          <div className="flex-1 overflow-y-auto">
            {rmTab === 'overview' && <OverviewTab p={project} />}
            {rmTab === 'install' && <InstallTab p={project} />}
            {rmTab === 'usage' && <UsageTab p={project} />}
            {rmTab === 'verify' && <VerifyTab p={project} checks={checks} toggleCheck={toggleCheck} notes={notes} setNote={setNote} />}
          </div>

          {/* Footer */}
          <div className="flex flex-col sm:flex-row gap-2 p-4 border-t border-dr-bd3 flex-shrink-0 bg-dr-bg2 rounded-b-md">
            <Button variant="primary" size="md" className="flex-1 justify-center text-center" onClick={() => cycleStatus(project.id)}>
              {statusBtnLabel}
            </Button>
            <Button variant="default" size="md" className="flex-1 text-center" onClick={() => {
              setRmTab('verify')
            }}>
              [ AÑADIR NOTA ]
            </Button>
          </div>
        </aside>
      </div>
    </>
  )
}

/* ── TABS ─────────────────────────────────────────────── */

function OverviewTab({ p }) {
  return (
    <div className="p-5 sm:p-6 flex flex-col gap-5">
      <div>
        <h2 className="text-base font-mono font-semibold text-dr-green leading-snug mb-1.5">{p.title}</h2>
        <div className="text-[10px] font-mono text-dr-t3 tracking-wide mb-3">
          {p.cat.toUpperCase()} · {p.xp || 50} XP
        </div>
        <div className="flex flex-wrap gap-1.5 mb-4">
          <LevelBadge level={p.level} />
          {p.tags.map(t => <Tag key={t}>{t}</Tag>)}
        </div>
        <p className="text-[11px] font-mono text-dr-t1 leading-[1.85] border-l-2 border-dr-green pl-3">
          {p.desc}
        </p>
      </div>

      <Section label="PROBLEMA QUE RESUELVE">
        <div className="bg-dr-bg2 border border-dr-bd3 rounded-sm p-3.5 text-[11px] font-mono text-dr-t1 leading-[1.8]">
          {p.problem}
        </div>
      </Section>

      <Section label="HERRAMIENTAS">
        <div className="flex flex-wrap gap-2">
          {(p.tools || []).map(t => (
            <span key={t} className="text-[10px] font-mono px-3 py-1.5 border border-dr-bd3 rounded-sm text-dr-t1 bg-dr-bg2 font-medium">
              {t}
            </span>
          ))}
        </div>
      </Section>

      <Section label="CASOS DE USO">
        <div className="flex flex-col gap-2">
          {(p.usecases || []).map((u, i) => (
            <div key={i} className="flex items-start gap-2.5 text-[11px] font-mono text-dr-t1 leading-snug">
              <ChevronRight size={12} className="text-dr-green flex-shrink-0 mt-0.5" />
              {u}
            </div>
          ))}
        </div>
      </Section>

      <Section label="RECURSOS">
        <div className="flex flex-col gap-1.5">
          {(p.resources || []).map(r => (
            <a
              key={r.url}
              href={r.url}
              target="_blank"
              rel="noreferrer"
              className="flex items-center gap-2.5 px-3 py-2.5 border border-dr-bd2 rounded-sm text-[11px] font-mono text-dr-t1 hover:text-dr-green hover:border-dr-green hover:bg-dr-bg2 transition-all"
            >
              <ExternalLink size={11} className="flex-shrink-0" />
              {r.name}
            </a>
          ))}
        </div>
      </Section>
    </div>
  )
}

function InstallTab({ p }) {
  return (
    <div className="p-5 sm:p-6 flex flex-col gap-5">
      <Section label="INSTALACIÓN RÁPIDA">
        <CodeBlock code={p.install || '# Sin instalación requerida'} />
      </Section>

      {(p.steps || []).length > 0 && (
        <Section label="PASOS DETALLADOS">
          <div className="flex flex-col gap-4">
            {p.steps.map((s, i) => (
              <div key={i} className="flex gap-3">
                <div className="w-6 h-6 rounded-full bg-dr-bg3 border border-dr-bd3 flex items-center justify-center flex-shrink-0 mt-0.5">
                  <span className="text-[9px] font-mono text-dr-t2 font-semibold">{i + 1}</span>
                </div>
                <div className="flex-1 min-w-0">
                  <div className="text-[11px] font-mono font-semibold text-dr-t1 mb-1">{s.title}</div>
                  <div className="text-[10px] font-mono text-dr-t2 mb-2.5 leading-relaxed">{s.desc}</div>
                  <CodeBlock code={s.code} />
                </div>
              </div>
            ))}
          </div>
        </Section>
      )}
    </div>
  )
}

function UsageTab({ p }) {
  return (
    <div className="p-5 sm:p-6 flex flex-col gap-5">
      <Section label="SIMULACIÓN TERMINAL">
        <Terminal lines={p.term || []} label={`${p.cat} — simulación`} />
      </Section>

      <Section label="CASOS DE USO">
        <div className="flex flex-col gap-2.5">
          {(p.usecases || []).map((u, i) => (
            <div key={i} className="border border-dr-bd3 rounded-sm p-3">
              <div className="flex items-start gap-2.5 text-[11px] font-mono text-dr-t1 leading-snug">
                <ChevronRight size={12} className="text-dr-green flex-shrink-0 mt-0.5" />
                {u}
              </div>
            </div>
          ))}
        </div>
      </Section>
    </div>
  )
}

function VerifyTab({ p, checks, toggleCheck, notes, setNote }) {
  return (
    <div className="p-5 sm:p-6 flex flex-col gap-5">
      <Section label="CHECKLIST DE VERIFICACIÓN">
        <div className="flex flex-col gap-2">
          {(p.checks || []).map((c, i) => {
            const key = `${p.id}-${i}`
            const done = !!checks[key]
            return (
              <button
                key={i}
                onClick={() => toggleCheck(p.id, i)}
                className={clsx(
                  'flex items-start gap-3 px-3 py-2.5 border rounded-sm text-left transition-all duration-150 w-full',
                  done ? 'border-dr-green bg-dr-g5' : 'border-dr-bd2 hover:border-dr-bd3'
                )}
              >
                <span className={clsx(
                  'text-[12px] flex-shrink-0 mt-0.5 transition-colors font-bold',
                  done ? 'text-dr-green' : 'text-dr-t3'
                )}>
                  {done ? '✓' : '○'}
                </span>
                <span className={clsx(
                  'text-[10px] font-mono leading-snug',
                  done ? 'text-dr-green' : 'text-dr-t1'
                )}>
                  {c}
                </span>
              </button>
            )
          })}
        </div>
        <div className="mt-2.5 text-[9px] font-mono text-dr-t2 text-right font-medium">
          {(p.checks || []).filter((_, i) => checks[`${p.id}-${i}`]).length} / {(p.checks || []).length} verificados
        </div>
      </Section>

      <Section label="NOTAS PERSONALES">
        <textarea
          value={notes[p.id] || ''}
          onChange={e => setNote(p.id, e.target.value)}
          placeholder="Tus notas, comandos útiles, problemas encontrados..."
          className={clsx(
            'w-full bg-dr-bg2 border border-dr-bd3 rounded-sm p-3',
            'text-[11px] font-mono text-dr-t1 leading-relaxed',
            'placeholder-dr-t3 resize-none outline-none',
            'focus:border-dr-green transition-colors',
            'min-h-[120px]'
          )}
        />
      </Section>
    </div>
  )
}

function Section({ label, children }) {
  return (
    <div>
      <div className="text-[8px] font-mono text-dr-green tracking-[.18em] mb-2.5 pb-2 border-b border-dr-bd3 font-semibold">
        {label}
      </div>
      {children}
    </div>
  )
}
