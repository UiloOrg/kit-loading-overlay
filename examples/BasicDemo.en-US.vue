<script setup lang="ts">
import { ULoadingOverlay } from '@uilo/kit-loading-overlay';
import { ref } from 'vue';

const open = ref(false);
const show = (): void => {
  open.value = true;
  setTimeout(() => {
    open.value = false;
  }, 1200);
};
</script>

<template>
  <div class="demo-loading">
    <button type="button" @click="show">Full screen</button>
    <ULoadingOverlay v-model:open="open" text="Loading…" @closed="open = false" />
  </div>
</template>

<style scoped>
.demo-loading button {
  padding: var(--uilo-space-2) var(--uilo-space-3);
  cursor: pointer;
  background: var(--uilo-color-bg-subtle);
  border: 1px solid var(--uilo-color-border-default);
  border-radius: var(--uilo-radius-md);
}
</style>
