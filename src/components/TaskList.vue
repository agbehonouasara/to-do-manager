<script setup lang="ts">
import { Status, labels, type Task, type Filter } from '@/types/task'
import TaskItem from './TaskItem.vue'
import { computed } from 'vue'
const props = defineProps<{ tasks: Task[]; query: string }>()
const filter = defineModel<Filter>({ required: true })
const emit = defineEmits<{ delete: [id: string]; 'update-status': [id: string, status: Status] }>()
const filters: Filter[] = ['all', ...Object.values(Status)]
const matches = computed(() =>
  props.tasks.filter((t) => t.title.toLowerCase().includes(props.query.trim().toLowerCase())),
)
const visible = computed(() =>
  matches.value.filter((t) => filter.value === 'all' || t.status === filter.value),
)
</script>
<template>
  <nav aria-label="Filtrer par statut">
    <button v-for="key in filters" :key="key" :aria-pressed="filter === key" @click="filter = key">
      {{ key === 'all' ? 'Toutes' : labels[key] }}
      <b>{{ matches.filter((t) => key === 'all' || t.status === key).length }}</b>
    </button>
  </nav>
  <p class="paper empty" v-if="!visible.length">
    {{
      tasks.length
        ? 'Aucune tâche pour cette sélection.'
        : 'Ton carnet est vide. Ajoute ta première tâche !'
    }}
  </p>
  <ul v-else>
    <TaskItem
      v-for="task in visible"
      :key="task.id"
      :task="task"
      @delete="emit('delete', $event)"
      @update-status="(id, status) => emit('update-status', id, status)"
    />
  </ul>
</template>
