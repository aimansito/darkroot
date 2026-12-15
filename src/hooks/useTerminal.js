import { useState, useEffect, useRef } from 'react'

export function useTerminal(lines = [], active = false) {
  const [rendered, setRendered] = useState([])
  const timers = useRef([])

  useEffect(() => {
    if (!active) return
    timers.current.forEach(clearTimeout)
    timers.current = []
    setRendered([])
    lines.forEach((line, i) => {
      const t = setTimeout(() => {
        setRendered(prev => [...prev, line])
      }, i * 380)
      timers.current.push(t)
    })
    return () => timers.current.forEach(clearTimeout)
  }, [active, lines])

  return rendered
}
