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
  <label class="sport-filter">
    <svg class="sport-filter__icon" viewBox="0 0 20 20" fill="none" aria-hidden="true">
      <path
        d="M3 4h14l-5.5 6.5V16l-3 1.5v-7L3 4z"
        stroke="currentColor"
        stroke-width="1.4"
        stroke-linejoin="round"
      />
    </svg>
    <select :value="modelValue" @change="onChange" aria-label="Filter by sport">
      <option value="">All sports</option>
      <option v-for="sport in sports" :key="sport" :value="sport">{{ sport }}</option>
    </select>
  </label>
</template>

<style scoped>
.sport-filter {
  display: flex;
  align-items: center;
  gap: 0.6rem;
  padding: 0 0.9rem;
  border: 1px solid var(--color-border);
  border-radius: var(--radius-sm);
  background: var(--color-surface);
  box-shadow: var(--shadow-sm);
  transition: border-color 0.15s ease, box-shadow 0.15s ease;
}

.sport-filter:focus-within {
  border-color: var(--color-accent);
  box-shadow: 0 0 0 3px var(--color-accent-soft);
}

.sport-filter__icon {
  flex: none;
  width: 16px;
  height: 16px;
  color: var(--color-text-muted);
}

.sport-filter select {
  padding: 0.65rem 0;
  font-size: 0.95rem;
  border: none;
  background: transparent;
  color: var(--color-text);
  cursor: pointer;
}

.sport-filter select:focus {
  outline: none;
}
</style>
