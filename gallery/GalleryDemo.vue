<script setup lang="ts">
import { ULoadingOverlay } from '@uilo/kit-loading-overlay';
import { ref } from 'vue';

const open = ref(false);
</script>

<template>
  <div class="demo-gallery">
    <button type="button" @click="open = true">打开全屏加载</button>
    <ULoadingOverlay v-model:open="open" text="加载中…" @closed="open = false" />
  </div>
</template>

<style scoped>
.demo-gallery button {
  padding: var(--uilo-space-2) var(--uilo-space-3);
  cursor: pointer;
  background: var(--uilo-color-bg-subtle);
  border: 1px solid var(--uilo-color-border-default);
  border-radius: var(--uilo-radius-md);
}
</style>
