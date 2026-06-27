import { defineStore } from 'pinia'

// ── Types ──────────────────────────────────────────────────────────────────

export interface Product {
  id: number
  name: string
  price: number
}

export interface CartItem extends Product {
  qty: number
}

interface CartState {
  products: Product[]
  cart: CartItem[]
}

// ── Store ──────────────────────────────────────────────────────────────────

export const useCartStore = defineStore('cart', {
  state: (): CartState => ({
    products: [
      { id: 1, name: 'Vue.js Handbook',    price: 29.99 },
      { id: 2, name: 'Pinia Deep Dive',    price: 19.99 },
      { id: 3, name: 'TypeScript Mastery', price: 34.99 },
      { id: 4, name: 'CSS Grid & Flexbox', price: 14.99 },
      { id: 5, name: 'Node.js in Practice',price: 24.99 },
    ],
    cart: [],
  }),

  getters: {
    totalItems: (state): number =>
      state.cart.reduce((sum, item) => sum + item.qty, 0),

    totalPrice: (state): number =>
      state.cart.reduce((sum, item) => sum + item.price * item.qty, 0),

    /** Look up a cart item by product id; returns undefined if not in cart. */
    cartItemById:
      (state) =>
      (id: number): CartItem | undefined =>
        state.cart.find((item) => item.id === id),
  },

  actions: {
    addToCart(product: Product): void {
      const existing = this.cart.find((item) => item.id === product.id)
      if (existing) {
        existing.qty++
      } else {
        this.cart.push({ ...product, qty: 1 })
      }
    },

    removeFromCart(productId: number): void {
      this.cart = this.cart.filter((item) => item.id !== productId)
    },

    updateQty(productId: number, qty: number): void {
      if (qty <= 0) {
        this.removeFromCart(productId)
        return
      }
      const item = this.cart.find((i) => i.id === productId)
      if (item) item.qty = qty
    },

    clearCart(): void {
      this.cart = []
    },
  },
})