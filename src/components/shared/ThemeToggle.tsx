import { useTheme } from '../../context/ThemeContext'

export function ThemeToggle() {
  const { theme, toggleTheme } = useTheme()
  return (
    <button className="theme-toggle" onClick={toggleTheme} aria-label={`Switch to ${theme === 'minimal' ? 'terminal' : 'minimal'} theme`}>
      <span className="theme-toggle-label">{theme === 'minimal' ? 'Minimal' : 'Terminal'}</span>
      <span className={`theme-toggle-switch ${theme === 'terminal' ? 'active' : ''}`} role="switch" aria-checked={theme === 'terminal'} />
    </button>
  )
}
