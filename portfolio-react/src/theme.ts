export type Theme = 'violet' | 'emerald' | 'rose' | 'amber' | 'cyan'

export const THEMES: Theme[] = ['violet', 'emerald', 'rose', 'amber', 'cyan']

const STORAGE_KEY = 'app-theme'

export function getInitialTheme(): Theme {
  const stored = localStorage.getItem(STORAGE_KEY) as Theme | null
  return stored && THEMES.includes(stored) ? stored : 'violet'
}

export function applyTheme(theme: Theme) {
  document.documentElement.setAttribute('data-theme', theme)
  localStorage.setItem(STORAGE_KEY, theme)
}

export function cycleTheme(current: Theme): Theme {
  const idx = THEMES.indexOf(current)
  return THEMES[(idx + 1) % THEMES.length]
}

// auto-theme helpers removed
