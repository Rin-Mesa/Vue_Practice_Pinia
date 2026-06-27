<template>
  <div class="exercise-card">
    <h2 class="exercise-title">
      <span class="badge">Ex 4</span>
      Shopping Cart Store
    </h2>

    <div class="two-col">
      <div>
        <p class="section-label">Products</p>
        <div v-for="p in cart.products" :key="p.id" class="product-row">
          <span class="product-name">{{ p.name }}</span>
          <span class="product-price">${{ p.price.toFixed(2) }}</span>
          <button class="btn-sm success" @click="cart.addToCart(p)">+ Add</button>
        </div>
      </div>

      <div>
        <p class="section-label">Cart</p>
        <div v-if="cart.cart.length === 0" class="empty">Cart is empty</div>
        <div v-for="item in cart.cart" :key="item.id" class="cart-row">
          <span class="product-name">{{ item.name }} <em>×{{ item.qty }}</em></span>
          <span class="product-price">${{ (item.price * item.qty).toFixed(2) }}</span>
          <button class="btn-sm danger" @click="cart.removeFromCart(item.id)">✕</button>
        </div>

        <div v-if="cart.cart.length > 0" class="cart-summary">
          <div class="summary-row"><span>Total items</span><strong>{{ cart.totalItems }}</strong></div>
          <div class="summary-row total"><span>Total price</span><strong>${{ cart.totalPrice.toFixed(2) }}</strong></div>
          <button class="btn danger" style="width:100%;margin-top:8px" @click="cart.clearCart()">Clear cart</button>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { useCartStore } from '../stores/cartStore'
const cart = useCartStore()
</script>
