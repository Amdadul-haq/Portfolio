type ThemeMode = 'light' | 'dark'

export const useTheme = () => {
  const mode = useState<ThemeMode>('theme-mode', () => 'light')

  const applyTheme = (value: ThemeMode) => {
    if (!import.meta.client) {
      return
    }

    document.documentElement.classList.toggle('dark', value === 'dark')
    localStorage.setItem('theme-mode', value)
  }

  const setTheme = (value: ThemeMode) => {
    mode.value = value
    applyTheme(value)
  }

  const toggleTheme = () => {
    setTheme(mode.value === 'dark' ? 'light' : 'dark')
  }

  if (import.meta.client) {
    onMounted(() => {
      const stored = localStorage.getItem('theme-mode') as ThemeMode | null
      const preferredDark = window.matchMedia('(prefers-color-scheme: dark)').matches
      const nextMode = stored ?? (preferredDark ? 'dark' : 'light')
      setTheme(nextMode)
    })
  }

  return {
    mode,
    isDark: computed(() => mode.value === 'dark'),
    setTheme,
    toggleTheme
  }
}
