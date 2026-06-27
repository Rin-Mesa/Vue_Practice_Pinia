<template>
    <div class="exercise-card">
        <h2 class="exercise-title">
            <span class="badge">Ex 1</span>
            Counter Store
        </h2>

        <div class="stat-row">
            <div class="stat">
                <p class="stat-label">Current count</p>
                <p class="stat-value" :class="{ negative: counter.count < 0 }">{{ counter.count }}</p>
            </div>
            <div class="stat">
                <p class="stat-label">Double count</p>
                <p class="stat-value accent">{{ counter.doubleCount }}</p>
            </div>
        </div>

        <div class="btn-row">
            <button class="btn" @click="counter.decrement()">− Decrement</button>
            <button class="btn danger" @click="counter.reset()">Reset</button>
            <button class="btn success" @click="counter.increment()">+ Increment</button>
        </div>
    </div>
</template>

<script setup>
import { useCounterStore } from '../stores/counterStore'
const counter = useCounterStore()
</script>
