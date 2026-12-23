<script setup lang="ts">
import { Status, type Task } from '@/types/task'

defineProps<{ task: Task }>()

const emit = defineEmits<{
  delete: [id: string]
  'update-status': [id: string, status: Status]
}>()

const statuses = Object.values(Status)

function onStatusChange(id: string, event: Event) {
  const select = event.target as HTMLSelectElement
  emit('update-status', id, select.value as Status)
}
</script>

<template>
  <main>
    <li>
      <span class="task-title">{{ task.title }}</span>
      <select :value="task.status" @change="onStatusChange(task.id, $event)">
        <option v-for="status in statuses" :key="status" :value="status">{{ status }}</option>
      </select>
      <button type="button" @click="emit('delete', task.id)">Supprimer</button>
    </li>
  </main>
</template>
