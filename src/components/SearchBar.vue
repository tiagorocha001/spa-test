<script setup lang="ts">
defineProps<{
  modelValue: string
}>()

const emit = defineEmits<{
  'update:modelValue': [value: string]
}>()

function onInput(event: Event) {
  emit('update:modelValue', (event.target as HTMLInputElement).value)
}
</script>

<template>
  <label class="search-bar">
    <svg class="search-bar__icon" viewBox="0 0 20 20" fill="none" aria-hidden="true">
      <circle cx="9" cy="9" r="6" stroke="currentColor" stroke-width="1.6" />
      <path d="M14 14L18 18" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" />
    </svg>
    <input
      type="search"
      :value="modelValue"
      @input="onInput"
      placeholder="Search leagues by name..."
      aria-label="Search leagues by name"
    />
  </label>
</template>

<style scoped>
.search-bar {
  display: flex;
  align-items: center;
  gap: 0.6rem;
  width: 100%;
  padding: 0 0.9rem;
  border: 1px solid var(--color-border);
  border-radius: var(--radius-sm);
  background: var(--color-surface);
  box-shadow: var(--shadow-sm);
  transition: border-color 0.15s ease, box-shadow 0.15s ease;
}

.search-bar:focus-within {
  border-color: var(--color-accent);
  box-shadow: 0 0 0 3px var(--color-accent-soft);
}

.search-bar__icon {
  flex: none;
  width: 18px;
  height: 18px;
  color: var(--color-text-muted);
}

.search-bar input {
  flex: 1;
  min-width: 0;
  padding: 0.65rem 0;
  font-size: 0.95rem;
  border: none;
  background: transparent;
  color: var(--color-text);
}

.search-bar input:focus {
  outline: none;
}

.search-bar input::-webkit-search-cancel-button {
  cursor: pointer;
}
</style>
