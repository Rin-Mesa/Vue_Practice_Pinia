import { defineStore } from 'pinia'

export interface User {
  name: string
  age: number
  email: string
}

export type UserPatch = Partial<User>

interface UserState extends User {
  lastUpdatedAt: number | null
}

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

function isValidEmail(email: string): boolean {
  return EMAIL_REGEX.test(email.trim())
}

function isValidAge(age: number): boolean {
  return Number.isInteger(age) && age >= 0 && age <= 150
}

export const useUserStore = defineStore('user', {
  state: (): UserState => ({
    name: 'Mesa RIN',
    age: 20,
    email: 'mesa@gmail.com',
    lastUpdatedAt: null,
  }),

  getters: {
    fullProfile: (state): User => ({
      name: state.name,
      age: state.age,
      email: state.email,
    }),

    displayName: (state): string => state.name.trim() || 'Anonymous',

    isProfileComplete: (state): boolean =>
      Boolean(state.name.trim()) &&
      isValidEmail(state.email) &&
      isValidAge(state.age),
  },

  actions: {
    updateName(name: string): void {
      const trimmed = name.trim()
      if (!trimmed) return
      this.name = trimmed
      this.lastUpdatedAt = Date.now()
    },

    updateAge(age: number): void {
      if (!isValidAge(age)) return
      this.age = age
      this.lastUpdatedAt = Date.now()
    },

    updateEmail(email: string): void {
      if (!isValidEmail(email)) return
      this.email = email.trim().toLowerCase()
      this.lastUpdatedAt = Date.now()
    },

    /** Apply multiple fields at once — only valid values are written. */
    updateProfile(patch: UserPatch): void {
      if (patch.name !== undefined) this.updateName(patch.name)
      if (patch.age !== undefined) this.updateAge(patch.age)
      if (patch.email !== undefined) this.updateEmail(patch.email)
    },

    reset(): void {
      this.name = ''
      this.age = 0
      this.email = ''
      this.lastUpdatedAt = null
    },
  },
})