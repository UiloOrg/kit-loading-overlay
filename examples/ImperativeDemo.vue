<script setup lang="ts">
import type { OverlayHandle } from '@uilo/kit-overlay';
import {
  showLoadingOverlay,
  type LoadingOverlayProps,
} from '@uilo/kit-loading-overlay';
import { onBeforeUnmount, ref } from 'vue';

const status = ref('空闲');
let handle: OverlayHandle<LoadingOverlayProps> | null = null;

const start = (): void => {
  status.value = '加载中';
  handle = showLoadingOverlay({ text: '命令式加载…', spinnerType: 'point' });
  setTimeout(() => {
    handle?.close();
    handle = null;
    status.value = '已完成';
  }, 1200);
};

onBeforeUnmount(() => {
  handle?.destroy();
  handle = null;
});
</script>

<template>
  <div class="demo-imperative">
    <button type="button" @click="start">命令式加载</button>
    <span class="demo-status">{{ status }}</span>
  </div>
</template>

<style scoped>
.demo-imperative {
  display: flex;
  gap: var(--uilo-space-3);
  align-items: center;
}

.demo-imperative button {
  padding: var(--uilo-space-2) var(--uilo-space-3);
  cursor: pointer;
  background: var(--uilo-color-bg-subtle);
  border: 1px solid var(--uilo-color-border-default);
  border-radius: var(--uilo-radius-md);
}

.demo-status {
  color: var(--uilo-color-text-muted);
  font-size: var(--uilo-font-size-12);
}
</style>
