<script setup lang="ts">
withDefaults(
  defineProps<{
    count?: number
  }>(),
  { count: 6 },
)
</script>

<template>
  <ul class="skeleton-list" aria-hidden="true">
    <li v-for="n in count" :key="n" class="skeleton-card">
      <span class="skeleton-card__avatar" />
      <span class="skeleton-card__body">
        <span class="skeleton-card__line skeleton-card__line--wide" />
        <span class="skeleton-card__line skeleton-card__line--narrow" />
      </span>
    </li>
  </ul>
</template>

<style scoped>
.skeleton-list {
  list-style: none;
  margin: 0;
  padding: 0;
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(260px, 1fr));
  gap: 0.75rem;
}

.skeleton-card {
  display: flex;
  align-items: center;
  gap: 0.85rem;
  padding: 0.85rem 1rem;
  border: 1px solid var(--color-border);
  border-radius: var(--radius-md);
  background: var(--color-surface);
}

.skeleton-card__avatar,
.skeleton-card__line {
  border-radius: 999px;
  background: linear-gradient(
    90deg,
    var(--color-border) 25%,
    var(--color-bg) 50%,
    var(--color-border) 75%
  );
  background-size: 200% 100%;
  animation: shimmer 1.4s ease-in-out infinite;
}

.skeleton-card__avatar {
  flex: none;
  width: 40px;
  height: 40px;
  border-radius: 50%;
}

.skeleton-card__body {
  flex: 1;
  display: flex;
  flex-direction: column;
  gap: 0.5rem;
}

.skeleton-card__line {
  height: 10px;
  border-radius: 6px;
}

.skeleton-card__line--wide {
  width: 70%;
}

.skeleton-card__line--narrow {
  width: 40%;
}
</style>
