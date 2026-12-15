import { useState } from 'react'
import { useTerminal } from '../../hooks/useTerminal'
import clsx from 'clsx'

const CLS = {
  dim:  'text-dr-t3',
  ok:   'text-dr-green',
  warn: 'text-dr-amber',
  err:  'text-dr-red',
}

export function Terminal({ lines = [], label = 'simulation' }) {
  const [active, setActive] = useState(false)
  const rendered = useTerminal(lines, active)

  return (
    <div className="rounded-sm overflow-hidden border border-dr-bd2 bg-[#040404]">
      <div className="flex items-center gap-1.5 px-3 py-2 bg-dr-bg2 border-b border-dr-bd2">
        <span className="w-2.5 h-2.5 rounded-full bg-[#ff5f57]" />
        <span className="w-2.5 h-2.5 rounded-full bg-[#febc2e]" />
        <span className="w-2.5 h-2.5 rounded-full bg-[#28c840]" />
        <span className="text-[8px] text-dr-t4 font-mono ml-2 tracking-wide">{label}</span>
      </div>
      <div className="p-3 font-mono text-[9px] leading-[1.85] min-h-[100px]">
        {active ? (
          <>
            {rendered.map((l, i) => (
              <div key={i} className={clsx('transition-opacity duration-200', CLS[l.cls] || 'text-dr-t2')}>
                {l.text}
              </div>
            ))}
            {rendered.length < lines.length && (
              <span className="text-dr-green term-cursor" />
            )}
          </>
        ) : (
          <span className="text-dr-t4">Pulsa ejecutar para iniciar la simulación...</span>
        )}
      </div>
      <div className="px-3 pb-3">
        <button
          onClick={() => { setActive(false); setTimeout(() => setActive(true), 50) }}
          className="text-[8px] font-mono text-dr-t3 border border-dr-bd2 px-3 py-1 rounded-sm hover:border-dr-g4 hover:text-dr-green transition-all"
        >
          ▶ EJECUTAR SIMULACIÓN
        </button>
      </div>
    </div>
  )
}
