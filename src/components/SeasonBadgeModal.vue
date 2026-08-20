<script setup lang="ts">
import type { League } from '../types/sportsdb'

defineProps<{
  league: League
  badgeUrl: string | null
  seasonLabel: string | null
  isLoading: boolean
  error: string | null
}>()

const emit = defineEmits<{
  close: []
}>()

function onKeydown(event: KeyboardEvent) {
  if (event.key === 'Escape') emit('close')
}
</script>

<template>
  <div class="modal-backdrop" @click.self="emit('close')" @keydown="onKeydown">
    <div class="modal" role="dialog" aria-modal="true" :aria-label="`${league.strLeague} season badge`">
      <button class="modal__close" type="button" @click="emit('close')" aria-label="Close">
        &times;
      </button>
      <h2 class="modal__title">{{ league.strLeague }}</h2>
      <p class="modal__subtitle">{{ league.strSport }}</p>

      <p v-if="isLoading" class="modal__status">Loading season badge...</p>
      <p v-else-if="error" class="modal__status modal__status--error">{{ error }}</p>
      <template v-else-if="badgeUrl">
        <img class="modal__badge" :src="badgeUrl" :alt="`${league.strLeague} season badge`" />
        <p v-if="seasonLabel" class="modal__subtitle">Season {{ seasonLabel }}</p>
      </template>
    </div>
  </div>
</template>

<style scoped>
.modal-backdrop {
  position: fixed;
  inset: 0;
  background: rgba(0, 0, 0, 0.5);
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 1rem;
  z-index: 10;
}

.modal {
  position: relative;
  background: var(--color-surface);
  color: var(--color-text);
  border-radius: 12px;
  padding: 1.5rem;
  max-width: 360px;
  width: 100%;
  text-align: center;
  box-shadow: 0 10px 40px rgba(0, 0, 0, 0.3);
}

.modal__close {
  position: absolute;
  top: 0.5rem;
  right: 0.5rem;
  background: none;
  border: none;
  font-size: 1.5rem;
  line-height: 1;
  cursor: pointer;
  color: var(--color-text-muted);
  padding: 0.25rem 0.5rem;
}

.modal__title {
  margin: 0 0 0.25rem;
  font-size: 1.25rem;
}

.modal__subtitle {
  margin: 0 0 1rem;
  color: var(--color-text-muted);
  font-size: 0.9rem;
}

.modal__status {
  padding: 2rem 0;
  color: var(--color-text-muted);
}

.modal__status--error {
  color: var(--color-error);
}

.modal__badge {
  max-width: 100%;
  max-height: 240px;
  object-fit: contain;
}
</style>
