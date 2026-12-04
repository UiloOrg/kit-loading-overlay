<script setup lang="ts">
import { UButton } from '@uilo/kit-button';
import { onBeforeUnmount, ref } from 'vue';

import { showLoadingOverlay, type LoadingOverlayProps } from '@uilo/kit-loading-overlay';

import type { ImperativeHandle } from '@uilo/kit-overlay';

const status = ref('空闲');
let handle: ImperativeHandle<LoadingOverlayProps> | null = null;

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
    <section class="demo-item">
      <h3 class="demo-item__title">命令式调用</h3>
      <UButton variant="secondary" @click="start">命令式加载</UButton>
      <span class="demo-status">{{ status }}</span>
    </section>
  </div>
</template>

<style scoped>
.demo-imperative {
  display: flex;
  gap: var(--uilo-space-3);
  align-items: center;
}

.demo-status {
  color: var(--uilo-color-text-muted);
  font-size: var(--uilo-font-size-12);
}

.demo-item {
  display: grid;
  justify-items: start;
  flex: 1 1 100%;
  gap: var(--uilo-space-2);
  min-width: 0;
}

.demo-item__title {
  margin: 0;
  color: var(--uilo-color-text-secondary);
  font-size: var(--uilo-font-size-13);
  font-weight: var(--uilo-font-weight-medium);
}
</style>
