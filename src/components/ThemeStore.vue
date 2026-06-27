<template>
    <div class="exercise-card" :class="{ 'theme-dark': theme.isDark }">
        <h2 class="exercise-title">
            <span class="badge">Ex 5</span>
            Theme Store
        </h2>

        <div class="theme-preview">
            <p class="theme-label">Current mode: <strong>{{ theme.isDark ? 'Dark Mode' : 'Light Mode' }}</strong></p>
            <div class="theme-box" :class="theme.isDark ? 'dark-box' : 'light-box'">
                <span class="theme-icon">{{ theme.isDark ? '🌙' : '☀️' }}</span>
                <span>{{ theme.isDark ? 'Dark mode active' : 'Light mode active' }}</span>
            </div>
        </div>

        <button class="btn toggle-btn" @click="theme.toggleTheme()">
            {{ theme.isDark ? '☀️ Switch to Light Mode' : '🌙 Switch to Dark Mode' }}
        </button>
    </div>
</template>

<script setup>
import { useThemeStore } from '../stores/themeStore'
const theme = useThemeStore()
</script>

<style scoped>

</style>
