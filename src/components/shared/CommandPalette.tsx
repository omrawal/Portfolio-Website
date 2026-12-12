import { useEffect, useMemo, useRef, useState } from 'react'
import { PALETTE_ACTIONS } from '../../data/portfolio'
import { useTheme } from '../../context/ThemeContext'

interface CommandPaletteProps {
  open: boolean
  onClose: () => void
}

export function CommandPalette({ open, onClose }: CommandPaletteProps) {
  const [query, setQuery] = useState('')
  const [selected, setSelected] = useState(0)
  const inputRef = useRef<HTMLInputElement>(null)
  const { theme } = useTheme()

  const filtered = useMemo(() => {
    const needle = query.trim().toLowerCase()
    return needle ? PALETTE_ACTIONS.filter((action) => action.label.toLowerCase().includes(needle) || action.meta.toLowerCase().includes(needle)) : [...PALETTE_ACTIONS]
  }, [query])

  useEffect(() => {
    if (open) {
      setQuery('')
      setSelected(0)
      requestAnimationFrame(() => inputRef.current?.focus())
    }
  }, [open])

  const execute = (action: (typeof PALETTE_ACTIONS)[number]) => {
    if ('section' in action) {
      document.getElementById(action.section)?.scrollIntoView({ behavior: 'smooth' })
    } else if ('url' in action) {
      window.open(action.url, '_blank', 'noopener,noreferrer')
    }
    onClose()
  }

  if (!open) return null

  return (
    <div
      className={theme === 'minimal' ? 'minimal-palette-overlay open' : 'terminal-palette-overlay open'}
      role="dialog"
      aria-modal="true"
      aria-label="Command palette"
      onMouseDown={(event) => {
        if (event.target === event.currentTarget) onClose()
      }}
    >
      <div className={theme === 'minimal' ? 'minimal-palette' : 'terminal-palette'}>
        <input
          ref={inputRef}
          value={query}
          onChange={(event) => {
            setQuery(event.target.value)
            setSelected(0)
          }}
          onKeyDown={(event) => {
            if (event.key === 'Escape') onClose()
            if (event.key === 'ArrowDown') {
              event.preventDefault()
              setSelected((current) => Math.min(current + 1, filtered.length - 1))
            }
            if (event.key === 'ArrowUp') {
              event.preventDefault()
              setSelected((current) => Math.max(current - 1, 0))
            }
            if (event.key === 'Enter' && filtered[selected]) execute(filtered[selected])
          }}
          className={theme === 'minimal' ? '' : 'terminal-palette-input'}
          placeholder={theme === 'minimal' ? 'Type to jump to a section or launch a subdomain...' : 'Type a command or search...'}
          aria-label="Command search"
        />
        {theme === 'minimal' ? (
          <div className="minimal-palette-list" role="listbox">
            {filtered.map((action, index) => (
              <button
                key={action.id}
                type="button"
                className="minimal-p-item"
                role="option"
                aria-selected={index === selected}
                onMouseEnter={() => setSelected(index)}
                onClick={() => execute(action)}
              >
                <span>{action.label}</span>
                <span>{action.meta}</span>
              </button>
            ))}
          </div>
        ) : (
          <>
            <div className="terminal-palette-list" role="listbox">
              {filtered.map((action, index) => (
                <button
                  key={action.id}
                  type="button"
                  className={`terminal-palette-item ${index === selected ? 'selected' : ''}`}
                  role="option"
                  aria-selected={index === selected}
                  onMouseEnter={() => setSelected(index)}
                  onClick={() => execute(action)}
                >
                  <span className="terminal-palette-item-label">{action.label}</span>
                  <span className="terminal-palette-item-meta">{action.meta}</span>
                </button>
              ))}
            </div>
            <div className="terminal-palette-hint">
              <span>↑↓ navigate · Enter execute · Esc close</span>
              <span>Ctrl+K command palette</span>
            </div>
          </>
        )}
      </div>
    </div>
  )
}
