import { useState } from 'react'
import { Copy, Check } from 'lucide-react'

export function CodeBlock({ code }) {
  const [copied, setCopied] = useState(false)

  const copy = async () => {
    await navigator.clipboard.writeText(code).catch(() => {})
    setCopied(true)
    setTimeout(() => setCopied(false), 1500)
  }

  return (
    <div className="relative group">
      <pre className="bg-[#040404] border border-dr-bd2 rounded-sm p-3 text-[9px] font-mono text-dr-g2 leading-[1.9] overflow-x-auto whitespace-pre">
        {code}
      </pre>
      <button
        onClick={copy}
        className="absolute top-2 right-2 p-1.5 border border-dr-bd2 rounded-sm bg-dr-bg2 text-dr-t4 hover:text-dr-green hover:border-dr-g4 transition-all opacity-0 group-hover:opacity-100"
      >
        {copied
          ? <Check size={10} className="text-dr-green" />
          : <Copy size={10} />
        }
      </button>
    </div>
  )
}
