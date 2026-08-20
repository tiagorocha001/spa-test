<script setup lang="ts">
defineProps<{
  modelValue: string
  sports: string[]
}>()

const emit = defineEmits<{
  'update:modelValue': [value: string]
}>()

function onChange(event: Event) {
  emit('update:modelValue', (event.target as HTMLSelectElement).value)
}
</script>

<template>
  <select
    class="sport-filter"
    :value="modelValue"
    @change="onChange"
    aria-label="Filter by sport"
  >
    <option value="">All sports</option>
    <option v-for="sport in sports" :key="sport" :value="sport">{{ sport }}</option>
  </select>
</template>

<style scoped>
.sport-filter {
  padding: 0.6rem 0.9rem;
  font-size: 1rem;
  border: 1px solid var(--color-border);
  border-radius: 8px;
  background: var(--color-surface);
  color: var(--color-text);
}

.sport-filter:focus {
  outline: 2px solid var(--color-accent);
  outline-offset: 1px;
}
</style>
