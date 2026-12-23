<script setup lang="ts">
const query = defineModel<string>({ required: true })
</script>
<template>
  <header>
    <div class="brand">Mon planner</div>
    <label class="search">
      <svg
        width="20"
        height="20"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        stroke-width="2"
      >
        <circle cx="10" cy="10" r="7" />
        <path d="m15 15 6 6" />
      </svg>
      <input
        type="search"
        v-model="query"
        placeholder="Rechercher une tâche"
        aria-label="Rechercher une tâche"
      />
    </label>
    <h1><img src="/planner.png" alt="Mes tâches" /></h1>
  </header>
</template>
