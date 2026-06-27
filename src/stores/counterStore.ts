import { defineStore } from 'pinia'

// ── Types ──────────────────────────────────────────────────────────────────

interface CounterState {
  count: number
}

// ── Store ──────────────────────────────────────────────────────────────────

export const useCounterStore = defineStore('counter', {
  state: (): CounterState => ({
    count: 0,
  }),

  getters: {
    doubleCount: (state): number => state.count * 2,

    isNegative: (state): boolean => state.count < 0,

    isZero: (state): boolean => state.count === 0,
  },

  actions: {
    increment(step: number = 1): void {
      this.count += step
    },

    decrement(step: number = 1): void {
      this.count -= step
    },

    reset(): void {
      this.count = 0
    },

    set(value: number): void {
      this.count = value
    },
  },
})