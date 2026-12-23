<script setup lang="ts">
import type { Status, Task } from '@/types/task'
import TaskItem from './TaskItem.vue'

defineProps<{ tasks: Task[] }>()

const emit = defineEmits<{
  delete: [id: string]
  'update-status': [id: string, status: Status]
}>()
</script>

<template>
  <p v-if="tasks.length === 0">Il n'y a pas de taches.</p>
  <ul v-else>
    <TaskItem
      v-for="task in tasks"
      :key="task.id"
      :task="task"
      @delete="emit('delete', $event)"
      @update-status="(id, status) => emit('update-status', id, status)"
    />
  </ul>
</template>
