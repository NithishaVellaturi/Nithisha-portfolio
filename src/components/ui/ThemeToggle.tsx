import { FaMoon, FaSun } from 'react-icons/fa6'
import { useTheme } from '../../context/theme-context'

export function ThemeToggle() {
  const { theme, toggleTheme } = useTheme()
  const isDark = theme === 'dark'

  return (
    <button
      type="button"
      onClick={toggleTheme}
      className="glass-panel inline-flex h-11 w-11 items-center justify-center rounded-full border border-[var(--border)] text-[var(--text-primary)] transition-transform duration-200 hover:-translate-y-0.5"
      aria-label={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
    >
      {isDark ? <FaSun className="h-4 w-4" /> : <FaMoon className="h-4 w-4" />}
    </button>
  )
}
