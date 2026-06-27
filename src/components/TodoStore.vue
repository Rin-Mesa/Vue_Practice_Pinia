<template>
  <div class="exercise-card">
    <h2 class="exercise-title">
      <span class="badge">Ex 3</span>
      Todo List Store
    </h2>

    <div class="stats-bar">
      <span class="pill">Total: {{ todo.totalTodos }}</span>
      <span class="pill success">Done: {{ todo.completedTodos.length }}</span>
      <span class="pill warning">Pending: {{ todo.pendingTodos.length }}</span>
    </div>

    <div class="input-row" style="margin-bottom:12px">
      <input v-model="newTodo" @keyup.enter="add" placeholder="Add a new todo..." />
      <button class="btn success" @click="add">Add</button>
    </div>

    <ul class="todo-list">
      <li v-for="t in todo.todos" :key="t.id" class="todo-item" :class="{ done: t.completed }">
        <input type="checkbox" :checked="t.completed" @change="todo.toggleTodo(t.id)" />
        <span class="todo-title">{{ t.title }}</span>
        <button class="btn-icon danger" @click="todo.deleteTodo(t.id)">✕</button>
      </li>
    </ul>

    <div v-if="todo.todos.length === 0" class="empty">No todos yet. Add one above!</div>
  </div>
</template>

<script setup>
import { ref } from 'vue'
import { useTodoStore } from '../stores/todoStore'
const todo = useTodoStore()
const newTodo = ref('')
function add() {
  todo.addTodo(newTodo.value)
  newTodo.value = ''
}
</script>
