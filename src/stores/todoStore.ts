import { defineStore } from 'pinia'

// ── Types ──────────────────────────────────────────────────────────────────

export interface Todo {
  id: number
  title: string
  completed: boolean
  createdAt: number
}

export type NewTodo = Pick<Todo, 'title'>

interface TodoState {
  todos: Todo[]
}

// ── Store ──────────────────────────────────────────────────────────────────

export const useTodoStore = defineStore('todo', {
  state: (): TodoState => ({
    todos: [
      { id: 1, title: 'Learn Pinia basics',      completed: true,  createdAt: Date.now() },
      { id: 2, title: 'Build a counter store',   completed: true,  createdAt: Date.now() },
      { id: 3, title: 'Complete all exercises',  completed: false, createdAt: Date.now() },
    ],
  }),

  getters: {
    completedTodos: (state): Todo[] => state.todos.filter((t) => t.completed),

    pendingTodos: (state): Todo[] => state.todos.filter((t) => !t.completed),

    totalTodos: (state): number => state.todos.length,

    completionRate: (state): number => {
      if (!state.todos.length) return 0
      const done = state.todos.filter((t) => t.completed).length
      return Math.round((done / state.todos.length) * 100)
    },

    /** Look up a single todo by id; returns undefined if not found. */
    todoById:
      (state) =>
      (id: number): Todo | undefined =>
        state.todos.find((t) => t.id === id),
  },

  actions: {
    addTodo(title: string): void {
      const trimmed = title.trim()
      if (!trimmed) return
      this.todos.push({
        id: Date.now(),
        title: trimmed,
        completed: false,
        createdAt: Date.now(),
      })
    },

    deleteTodo(id: number): void {
      this.todos = this.todos.filter((t) => t.id !== id)
    },

    toggleTodo(id: number): void {
      const todo = this.todos.find((t) => t.id === id)
      if (todo) todo.completed = !todo.completed
    },

    updateTitle(id: number, title: string): void {
      const trimmed = title.trim()
      if (!trimmed) return
      const todo = this.todos.find((t) => t.id === id)
      if (todo) todo.title = trimmed
    },

    completeAll(): void {
      this.todos.forEach((t) => (t.completed = true))
    },

    clearCompleted(): void {
      this.todos = this.todos.filter((t) => !t.completed)
    },
  },
})