import { Check, Monitor, Moon, Sun } from 'lucide-react';
import { useTheme, type ThemePreference } from '../../context/ThemeContext';
import { useContent } from '../../context/ContentContext';
import { ACCENT_PRESETS } from '../../services/cmsStorage';

export function AdminThemeSection() {
  const { theme, preference, systemTheme, setPreference } = useTheme();
  const { cms, setAccentPreset } = useContent();

  const modes: Array<{
    id: ThemePreference;
    label: string;
    description: string;
    icon: typeof Monitor;
  }> = [
    {
      id: 'system',
      label: 'Follow Device (Automatic)',
      description: `Matches visitor OS setting via prefers-color-scheme (your device currently reports ${systemTheme} mode).`,
      icon: Monitor,
    },
    {
      id: 'light',
      label: 'Light Mode',
      description: 'Warm bakery parchment canvas with crisp dark espresso typography.',
      icon: Sun,
    },
    {
      id: 'dark',
      label: 'Dark Mode',
      description: 'Charcoal tea-house canvas with warm cream text and softened contrast.',
      icon: Moon,
    },
  ];

  return (
    <div className="space-y-8 max-w-4xl">
      <div className="space-y-1">
        <h1 className="font-display text-2xl sm:text-3xl font-semibold tracking-tight text-[var(--text-primary)]">
          Theme &amp; Appearance
        </h1>
        <p className="text-sm text-[var(--text-secondary)]">
          Control automatic light/dark detection and preview brand accent presets across both the public website and Admin Panel.
        </p>
      </div>

      {/* Color Mode Selector */}
      <section className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-6 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h2 className="font-display text-lg font-semibold text-[var(--text-primary)]">
            Color Scheme Mode
          </h2>
          <span className="text-xs text-[var(--text-muted)]">
            Currently displaying: <strong className="text-[var(--text-primary)]">{theme}</strong> mode
          </span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-3.5">
          {modes.map((mode) => {
            const Icon = mode.icon;
            const active = preference === mode.id;
            return (
              <button
                key={mode.id}
                type="button"
                aria-pressed={active}
                onClick={() => setPreference(mode.id)}
                className={`rounded-xl border p-4 text-left transition-colors cursor-pointer space-y-2 ${
                  active
                    ? 'border-[var(--accent)] bg-[var(--accent-soft)]/50'
                    : 'border-[var(--border-subtle)] bg-[var(--bg-canvas)] hover:border-[var(--border-strong)]'
                }`}
              >
                <div className="flex items-center justify-between gap-2">
                  <Icon className="w-5 h-5 text-[var(--accent)]" aria-hidden="true" />
                  {active && <Check className="w-4 h-4 text-[var(--accent)]" aria-hidden="true" />}
                </div>
                <p className="text-sm font-semibold text-[var(--text-primary)]">{mode.label}</p>
                <p className="text-xs leading-relaxed text-[var(--text-secondary)]">
                  {mode.description}
                </p>
              </button>
            );
          })}
        </div>
      </section>

      {/* Brand Accent Preset */}
      <section className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-6 space-y-4">
        <div className="space-y-1">
          <h2 className="font-display text-lg font-semibold text-[var(--text-primary)]">
            Brand Accent Palette
          </h2>
          <p className="text-xs sm:text-sm text-[var(--text-secondary)]">
            Keep Carrot Terracotta as the official default or preview seasonal accent palettes during client demos.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
          {ACCENT_PRESETS.map((preset) => {
            const selected = cms.appearance.accentPreset === preset.id;
            const swatch = theme === 'dark' ? preset.dark.accent : preset.light.accent;
            return (
              <button
                key={preset.id}
                type="button"
                aria-pressed={selected}
                onClick={() => setAccentPreset(preset.id)}
                className={`flex items-start gap-3.5 rounded-xl border p-4 text-left transition-colors cursor-pointer ${
                  selected
                    ? 'border-[var(--accent)] bg-[var(--accent-soft)]/50'
                    : 'border-[var(--border-subtle)] bg-[var(--bg-canvas)] hover:border-[var(--border-strong)]'
                }`}
              >
                <span
                  className="mt-0.5 h-8 w-8 rounded-lg shrink-0 border border-black/10"
                  style={{ backgroundColor: swatch }}
                  aria-hidden="true"
                />
                <div className="min-w-0 flex-1 space-y-1">
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-sm font-semibold text-[var(--text-primary)]">
                      {preset.label}
                    </span>
                    {selected && (
                      <Check className="w-4 h-4 text-[var(--accent)] shrink-0" aria-hidden="true" />
                    )}
                  </div>
                  <p className="text-xs text-[var(--text-secondary)] leading-relaxed">
                    {preset.description}
                  </p>
                </div>
              </button>
            );
          })}
        </div>
      </section>
    </div>
  );
}
