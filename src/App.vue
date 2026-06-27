<template>
  <div :class="['app', { dark: theme.isDark }]">
    <header class="app-header">
      <div class="header-inner">
        <div>
          <h1 class="app-title">Pinia Exercises</h1>
          <p class="app-sub">Vue 3 + Pinia State Management</p>
        </div>
        <div class="tab-bar">
          <router-link 
            v-for="tab in tabs" 
            :key="tab.id" 
            :to="'/' + tab.id"
            class="tab-btn" 
            active-class="active"
          >
            {{ tab.label }}
          </router-link>
        </div>
      </div>
    </header>

    <main class="app-main">
      <router-view />
    </main>
  </div>
</template>

<script setup>
import { useThemeStore } from './stores/themeStore'

const theme = useThemeStore()

const tabs = [
  { id: 'counter', label: 'Counter' },
  { id: 'user', label: 'User' },
  { id: 'todo', label: 'Todos' },
  { id: 'cart', label: 'Cart' },
  { id: 'theme', label: 'Theme' },
]
</script>
