import { defineStore } from 'pinia'

export type ThemeMode = 'light' | 'dark' | 'system'

interface ThemeState {
  mode: ThemeMode
}

function getSystemPreference(): ThemeMode {
  return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light'
}

function resolveMode(mode: ThemeMode): Exclude<ThemeMode, 'system'> {
  return mode === 'system' ? getSystemPreference() : mode
}

export const useThemeStore = defineStore('theme', {
  state: (): ThemeState => ({
    mode: 'system',
  }),

  getters: {
    isDark: (state): boolean => resolveMode(state.mode) === 'dark',

    isLight: (state): boolean => resolveMode(state.mode) === 'light',

    resolvedMode: (state): Exclude<ThemeMode, 'system'> => resolveMode(state.mode),
  },

  actions: {
    toggleTheme(): void {
      this.mode = this.isDark ? 'light' : 'dark'
    },

    setMode(mode: ThemeMode): void {
      this.mode = mode
    },
  },
})
