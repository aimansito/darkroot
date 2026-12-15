import { useState, useEffect } from 'react'
import { X } from 'lucide-react'
import clsx from 'clsx'
import { useStore } from '../../store/useStore'
import { CATEGORIES } from '../../data/projects'
import { Button } from '../ui/Button'

const ALL_TAGS = ['redes','malware','cripto','web','Python','forense','wifi','IoT','cloud','Docker','Linux','Windows','red team','blue team','SIEM','pentest','OSINT','IDS/IPS']

export function AddProjectModal({ open, onClose }) {
  const { addProject } = useStore()
  const [form, setForm] = useState({ title: '', level: 'beginner', cat: 'redes', desc: '', tools: '', install: '' })
  const [selTags, setSelTags] = useState([])
  const [saved, setSaved] = useState(false)

  useEffect(() => {
    if (!open) { setForm({ title: '', level: 'beginner', cat: 'redes', desc: '', tools: '', install: '' }); setSelTags([]); setSaved(false) }
  }, [open])

  useEffect(() => {
    if (!open) return
    const handler = (e) => { if (e.key === 'Escape') onClose() }
    window.addEventListener('keydown', handler)
    return () => window.removeEventListener('keydown', handler)
  }, [open, onClose])

  const save = () => {
    if (!form.title.trim()) return
    addProject({
      ...form,
      tags: selTags,
      tools: form.tools.split(',').map(t => t.trim()).filter(Boolean),
    })
    setSaved(true)
    setTimeout(onClose, 800)
  }

  if (!open) return null

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/70" onClick={onClose}>
      <div
        className="bg-dr-bg1 border border-dr-bd3 rounded-sm w-[520px] max-h-[85vh] overflow-y-auto animate-fade-in"
        onClick={e => e.stopPropagation()}
      >
        {/* Header */}
        <div className="flex items-center justify-between px-5 py-4 border-b border-dr-bd2">
          <span className="text-[11px] font-mono font-semibold text-dr-green tracking-[.14em]">// NUEVO PROYECTO</span>
          <button onClick={onClose} className="text-dr-t4 hover:text-dr-t1 p-1 rounded-sm hover:bg-dr-bg3 transition-all">
            <X size={13} />
          </button>
        </div>

        {/* Form */}
        <div className="p-5 flex flex-col gap-4">
          <Field label="TÍTULO DEL PROYECTO">
            <input
              className={inputCls}
              value={form.title}
              onChange={e => setForm(f => ({ ...f, title: e.target.value }))}
              placeholder="Ej: Configura un IDS con Suricata..."
              autoFocus
            />
          </Field>

          <div className="grid grid-cols-2 gap-3">
            <Field label="NIVEL">
              <select className={inputCls} value={form.level} onChange={e => setForm(f => ({ ...f, level: e.target.value }))}>
                <option value="beginner">PRINCIPIANTE</option>
                <option value="intermediate">INTERMEDIO</option>
                <option value="advanced">AVANZADO</option>
              </select>
            </Field>
            <Field label="CATEGORÍA">
              <select className={inputCls} value={form.cat} onChange={e => setForm(f => ({ ...f, cat: e.target.value }))}>
                {CATEGORIES.map(c => <option key={c.id} value={c.id}>{c.label.toUpperCase()}</option>)}
              </select>
            </Field>
          </div>

          <Field label="DESCRIPCIÓN">
            <textarea
              className={clsx(inputCls, 'resize-none min-h-[70px] leading-relaxed')}
              value={form.desc}
              onChange={e => setForm(f => ({ ...f, desc: e.target.value }))}
              placeholder="¿Qué aprenderás? ¿Qué problema resuelve?"
            />
          </Field>

          <Field label="HERRAMIENTAS (separadas por coma)">
            <input
              className={inputCls}
              value={form.tools}
              onChange={e => setForm(f => ({ ...f, tools: e.target.value }))}
              placeholder="Ej: Nmap, Wireshark, Python"
            />
          </Field>

          <Field label="INSTALACIÓN RÁPIDA">
            <textarea
              className={clsx(inputCls, 'resize-none min-h-[70px] leading-relaxed font-mono text-dr-g2')}
              value={form.install}
              onChange={e => setForm(f => ({ ...f, install: e.target.value }))}
              placeholder="apt install ... / pip install ... / git clone ..."
            />
          </Field>

          <Field label="TAGS">
            <div className="flex flex-wrap gap-1.5 mt-1">
              {ALL_TAGS.map(t => (
                <button
                  key={t}
                  onClick={() => setSelTags(prev => prev.includes(t) ? prev.filter(x => x !== t) : [...prev, t])}
                  className={clsx(
                    'text-[8px] font-mono px-2 py-1 rounded-sm border transition-all',
                    selTags.includes(t)
                      ? 'bg-dr-g5 text-dr-green border-dr-g4'
                      : 'bg-dr-bg3 text-dr-t3 border-dr-bd2 hover:border-dr-bd3'
                  )}
                >
                  {t}
                </button>
              ))}
            </div>
          </Field>
        </div>

        {/* Actions */}
        <div className="flex justify-end gap-2 px-5 pb-5">
          <Button variant="default" size="md" onClick={onClose}>CANCELAR</Button>
          <Button variant="primary" size="md" onClick={save}>
            {saved ? '✓ GUARDADO' : 'GUARDAR PROYECTO'}
          </Button>
        </div>
      </div>
    </div>
  )
}

function Field({ label, children }) {
  return (
    <div>
      <label className="block text-[7.5px] font-mono text-dr-t4 tracking-[.16em] mb-1.5">{label}</label>
      {children}
    </div>
  )
}

const inputCls = 'w-full bg-dr-bg2 border border-dr-bd3 text-dr-t1 font-mono text-[10px] px-3 py-2 rounded-sm outline-none focus:border-dr-g4 transition-colors placeholder-dr-t4'
