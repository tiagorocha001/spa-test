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
  <input
    class="search-bar"
    type="search"
    :value="modelValue"
    @input="onInput"
    placeholder="Search leagues by name..."
    aria-label="Search leagues by name"
  />
</template>

<style scoped>
.search-bar {
  width: 100%;
  padding: 0.6rem 0.9rem;
  font-size: 1rem;
  border: 1px solid var(--color-border);
  border-radius: 8px;
  background: var(--color-surface);
  color: var(--color-text);
}

.search-bar:focus {
  outline: 2px solid var(--color-accent);
  outline-offset: 1px;
}
</style>
