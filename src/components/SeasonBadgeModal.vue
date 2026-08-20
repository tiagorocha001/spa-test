<script setup lang="ts">
import { computed } from 'vue'
import type { League } from '../types/sportsdb'
import { colorForSport } from '../utils/sportColor'

const props = defineProps<{
  league: League
  badgeUrl: string | null
  seasonLabel: string | null
  isLoading: boolean
  error: string | null
}>()

const emit = defineEmits<{
  close: []
}>()

const palette = computed(() => colorForSport(props.league.strSport))

function onKeydown(event: KeyboardEvent) {
  if (event.key === 'Escape') emit('close')
}
</script>

<template>
  <div class="modal-backdrop" @click.self="emit('close')" @keydown="onKeydown">
    <div class="modal" role="dialog" aria-modal="true" :aria-label="`${league.strLeague} season badge`">
      <button class="modal__close" type="button" @click="emit('close')" aria-label="Close">
        <svg viewBox="0 0 20 20" fill="none" aria-hidden="true">
          <path d="M5 5l10 10M15 5L5 15" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" />
        </svg>
      </button>

      <span class="modal__sport" :style="{ color: palette.fg, background: palette.bg }">
        {{ league.strSport }}
      </span>
      <h2 class="modal__title">{{ league.strLeague }}</h2>

      <div class="modal__stage">
        <div v-if="isLoading" class="modal__spinner" role="status" aria-label="Loading season badge" />
        <p v-else-if="error" class="modal__status modal__status--error">{{ error }}</p>
        <template v-else-if="badgeUrl">
          <img class="modal__badge" :src="badgeUrl" :alt="`${league.strLeague} season badge`" />
        </template>
      </div>

      <p v-if="!isLoading && !error && seasonLabel" class="modal__season">
        Season {{ seasonLabel }}
      </p>
    </div>
  </div>
</template>

<style scoped>
.modal-backdrop {
  position: fixed;
  inset: 0;
  background: rgba(10, 12, 16, 0.55);
  backdrop-filter: blur(3px);
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 1rem;
  z-index: 10;
  animation: fade-in 0.15s ease both;
}

.modal {
  position: relative;
  background: var(--color-surface-raised);
  color: var(--color-text);
  border-radius: var(--radius-lg);
  padding: 1.75rem;
  max-width: 380px;
  width: 100%;
  text-align: center;
  box-shadow: var(--shadow-lg);
  animation: fade-in 0.2s ease both;
}

.modal__close {
  position: absolute;
  top: 0.9rem;
  right: 0.9rem;
  width: 32px;
  height: 32px;
  display: flex;
  align-items: center;
  justify-content: center;
  background: var(--color-bg);
  border: 1px solid var(--color-border);
  border-radius: 50%;
  cursor: pointer;
  color: var(--color-text-muted);
  transition: color 0.15s ease, border-color 0.15s ease;
}

.modal__close svg {
  width: 14px;
  height: 14px;
}

.modal__close:hover {
  color: var(--color-accent);
  border-color: var(--color-accent);
}

.modal__sport {
  display: inline-block;
  font-size: 0.7rem;
  font-weight: 700;
  text-transform: uppercase;
  letter-spacing: 0.04em;
  padding: 0.2rem 0.6rem;
  border-radius: 999px;
  margin-bottom: 0.6rem;
}

.modal__title {
  margin: 0 0 1.25rem;
  font-size: 1.3rem;
}

.modal__stage {
  min-height: 200px;
  display: flex;
  align-items: center;
  justify-content: center;
  background: var(--color-bg);
  border: 1px solid var(--color-border);
  border-radius: var(--radius-md);
  padding: 1rem;
}

.modal__status {
  color: var(--color-text-muted);
  margin: 0;
}

.modal__status--error {
  color: var(--color-error);
}

.modal__badge {
  max-width: 100%;
  max-height: 220px;
  object-fit: contain;
  filter: drop-shadow(0 8px 20px rgba(16, 24, 40, 0.18));
}

.modal__season {
  margin: 1rem 0 0;
  color: var(--color-text-muted);
  font-size: 0.9rem;
}

.modal__spinner {
  width: 32px;
  height: 32px;
  border-radius: 50%;
  border: 3px solid var(--color-border);
  border-top-color: var(--color-accent);
  animation: spin 0.8s linear infinite;
}

@keyframes spin {
  to {
    transform: rotate(360deg);
  }
}
</style>
