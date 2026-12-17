<script setup lang="ts">
import { nextTick, onMounted, ref } from 'vue';

import { ULoadingOverlay, type LoadingOverlayExpose } from '@uilo/kit-loading-overlay';

const overlayRef = ref<LoadingOverlayExpose | null>(null);
const exposeOpen = ref(false);
const exposeLog = ref('未读取');
const quickOpen = ref(false);

const readExpose = (): void => {
  const current = overlayRef.value;
  if (!current) {
    exposeLog.value = '未挂载';
    return;
  }
  const root = current.root;
  const spinner = current.subComponents.spinner;
  exposeLog.value = `root=${root ? 'set' : 'none'}｜spinner=${spinner ? 'set' : 'none'}`;
};

const showExpose = async (): Promise<void> => {
  exposeOpen.value = true;
  await nextTick();
  await nextTick();
  readExpose();
  window.setTimeout(() => {
    exposeOpen.value = false;
  }, 1200);
};

const showQuick = (): void => {
  quickOpen.value = true;
  window.setTimeout(() => {
    quickOpen.value = false;
  }, 100);
};

onMounted(readExpose);
</script>

<template>
  <section id="coverage-loading-overlay">
    <section id="coverage-loading-expose">
      <button id="coverage-loading-expose-show" type="button" @click="showExpose">
        打开并读取暴露对象
      </button>
      <p id="coverage-loading-expose-log">{{ exposeLog }}</p>
      <ULoadingOverlay
        ref="overlayRef"
        :open="exposeOpen"
        text="读取暴露对象"
        @update:open="exposeOpen = $event"
      />
    </section>
    <section id="coverage-loading-quick">
      <button id="coverage-loading-quick-show" type="button" @click="showQuick">
        快速关闭加载
      </button>
      <p id="coverage-loading-quick-state">{{ quickOpen ? 'open' : 'closed' }}</p>
      <ULoadingOverlay
        :open="quickOpen"
        text="最短展示"
        :min-duration="2000"
        @update:open="quickOpen = $event"
      />
    </section>
  </section>
</template>
