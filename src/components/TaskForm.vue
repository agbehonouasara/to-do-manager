<script setup lang="ts">
import { ref } from 'vue'

const emit = defineEmits<{ add: [title: string] }>()
const newTitle = ref('')
const error = ref('')

function addTask() {
  const title = newTitle.value.trim()
 
  if (title === '') {
    error.value = 'Le titre est obligatoire'
    return
  }
  error.value = ''
  emit('add', title)
  newTitle.value = ''
}
</script>

<template>
  <form @submit.prevent="addTask">
    <label for="task-title">Nouvel tache</label>
    <input id="task-title" v-model="newTitle" type="text" placeholder="Que faire ?" />
    <button type="submit">Ajouter</button>
    <p v-if="error" class="error">{{ error }}</p>
  </form>
</template>

<style scoped>
.error {
  color: blue;
}
</style>
