import { Moon, Sun } from 'lucide-react';
import { useTheme } from '../context/ThemeContext';

interface ThemeToggleProps {
  showLabel?: boolean;
  className?: string;
}

export function ThemeToggle({ showLabel = false, className = '' }: ThemeToggleProps) {
  const { theme, preference, toggleTheme } = useTheme();
  const isDark = theme === 'dark';
  const modeHint =
    preference === 'system'
      ? `Following device (${isDark ? 'dark' : 'light'}) — click to switch`
      : isDark
        ? 'Switch to light mode'
        : 'Switch to dark mode';

  return (
    <button
      type="button"
      onClick={toggleTheme}
      aria-label={isDark ? 'Switch to light theme' : 'Switch to dark theme'}
      aria-pressed={isDark}
      title={modeHint}
      className={`inline-flex items-center justify-center gap-2 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-surface)] text-[var(--text-primary)] hover:border-[var(--border-strong)] hover:bg-[var(--bg-elevated)] transition-colors duration-150 cursor-pointer whitespace-nowrap shrink-0 min-h-[40px] min-w-[40px] px-2.5 ${className}`}
    >
      {isDark ? (
        <Sun className="w-4 h-4 text-[var(--accent)]" aria-hidden="true" />
      ) : (
        <Moon className="w-4 h-4 text-[var(--text-secondary)]" aria-hidden="true" />
      )}
      {showLabel && (
        <span className="text-sm font-medium">
          {isDark ? 'Light Mode' : 'Dark Mode'}
        </span>
      )}
    </button>
  );
}
