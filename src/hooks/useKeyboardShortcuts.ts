import { useEffect } from 'react'

export function useKeyboardShortcuts(onPalette: () => void, onThemeToggle: () => void) {
  useEffect(() => {
    const handler = (event: KeyboardEvent) => {
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === 'k') {
        event.preventDefault()
        onPalette()
      }
      if (event.key.toLowerCase() === 't' && !event.metaKey && !event.ctrlKey && !event.altKey) {
        const target = event.target as HTMLElement
        if (!target.matches('input, textarea, [contenteditable]')) {
          event.preventDefault()
          onThemeToggle()
        }
      }
    }
    window.addEventListener('keydown', handler)
    return () => window.removeEventListener('keydown', handler)
  }, [onPalette, onThemeToggle])
}
