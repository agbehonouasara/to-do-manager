<script setup lang="ts">
import { labels, Status, type Task } from '@/types/task'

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
  <li class="paper" :class="{ done: task.status === Status.Done }">
    <span class="task-title">{{ task.title }}</span>
    <select aria-label="Statut" :value="task.status" @change="onStatusChange(task.id, $event)">
      <option v-for="status in statuses" :key="status" :value="status">{{ labels[status] }}</option>
    </select>
    <button
      type="button"
      @click="emit('delete', task.id)"
      aria-label="Supprimer la tâche"
      title="Supprimer"
    >
      ×
    </button>
  </li>
</template>
