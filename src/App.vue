<script setup lang="ts">
import { Status, type Task } from './types/task.ts'

import { ref, watch } from 'vue'
import TaskForm from './components/TaskForm.vue'
import TaskList from './components/TaskList.vue'
import AppHeader from './components/AppHeader.vue'
import AppFooter from './components/AppFooter.vue'

const STORAGE_KEY = 'to-do-manager-tasks'

function isTask(value: unknown): value is Task {
  if (typeof value !== 'object' || value === null) return false
  const item = value as Record<string, unknown>
  return (
    typeof item.id === 'string' &&
    typeof item.title === 'string' &&
    Object.values(Status).includes(item.status as Status)
  )
}

function loadTasks(): Task[] {
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    if (raw === null) return []
    const parsed: unknown = JSON.parse(raw)
    if (!Array.isArray(parsed)) return []
    return parsed.filter(isTask)
  } catch {
    return []
  }
}

const tasks = ref<Task[]>(loadTasks())
const storageError = ref('')

watch(
  tasks,
  (value) => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(value))
      storageError.value = ''
    } catch {
      storageError.value = "Impossible d'enregister les taches"
    }
  },
  { deep: true },
)

function addTask(title: string) {
  tasks.value.push({
    id: crypto.randomUUID(),
    title,
    status: Status.Todo,
  })
}
function deleteTask(id: string) {
  tasks.value = tasks.value.filter((task) => task.id !== id)
}

function updateStatus(id: string, status: Status) {
  const task = tasks.value.find((item) => item.id === id)
  if (task) task.status = status
}
</script>

<template>
  <AppHeader />
  <main>
    <TaskForm @add="addTask" />
    <p v-if="storageError" class="error">{{ storageError }}</p>
    <TaskList :tasks="tasks" @delete="deleteTask" @update-status="updateStatus" />
  </main>
  <AppFooter />
</template>

<style scoped>
.error {
  width: 100%;
  margin: 0;
  color: blue;
}
</style>
