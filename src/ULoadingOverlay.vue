<script setup lang="ts">
import { useScrollLock } from '@uilo/kit-overlay';
import { computed, onBeforeUnmount, ref, watch } from 'vue';

import type { Emits, Props } from './loading.types';

const props = withDefaults(defineProps<Props>(), {
  spinnerType: 'line',
  spinnerSize: 'md',
  delay: 0,
  minDuration: 0,
  mask: true,
});
const emit = defineEmits<Emits>();

const visible = ref(false);
let showTimer: ReturnType<typeof setTimeout> | null = null;
let hideTimer: ReturnType<typeof setTimeout> | null = null;
let shownAt = 0;

const clearTimers = (): void => {
  if (showTimer) clearTimeout(showTimer);
  if (hideTimer) clearTimeout(hideTimer);
  showTimer = null;
  hideTimer = null;
};

const show = (): void => {
  visible.value = true;
  shownAt = Date.now();
};

const hide = (): void => {
  visible.value = false;
  emit('closed');
};

watch(
  () => props.open,
  (open) => {
    clearTimers();
    if (open) {
      if (props.delay > 0) showTimer = setTimeout(show, props.delay);
      else show();
      return;
    }
    if (!visible.value) {
      emit('closed');
      return;
    }
    const remaining = props.minDuration - (Date.now() - shownAt);
    if (remaining > 0) hideTimer = setTimeout(hide, remaining);
    else hide();
  },
  { immediate: true },
);

useScrollLock(computed(() => visible.value && props.mask));

onBeforeUnmount(clearTimers);
</script>

<template>
  <Teleport to="body">
    <div
      v-if="visible"
      class="u-loading-overlay"
      :class="{ 'u-loading-overlay--mask': mask }"
      :style="mask && background ? { background } : undefined"
      role="status"
      aria-live="polite"
      :aria-busy="true"
    >
      <div class="u-loading-overlay__content">
        <span
          class="u-loading__spinner"
          :class="[`u-loading__spinner--${spinnerType}`, `u-loading__spinner--${spinnerSize}`]"
          aria-hidden="true"
        />
        <span v-if="text" class="u-loading-overlay__text">{{ text }}</span>
      </div>
    </div>
  </Teleport>
</template>

<style scoped>
.u-loading-overlay {
  position: fixed;
  inset: 0;
  z-index: var(--uilo-z-overlay, 2000);
  display: flex;
  align-items: center;
  justify-content: center;
}

.u-loading-overlay--mask {
  background: rgb(0 0 0 / 32%);
}

.u-loading-overlay__content {
  display: flex;
  flex-direction: column;
  gap: var(--uilo-space-2);
  align-items: center;
  padding: var(--uilo-space-4);
  color: var(--uilo-color-text-inverse);
  font-family: var(--uilo-font-sans);
  font-size: var(--uilo-font-size-13);
}

.u-loading__spinner {
  display: inline-block;
  border-radius: var(--uilo-radius-full);
}

.u-loading__spinner--line {
  width: 32px;
  height: 32px;
  border: 3px solid rgb(255 255 255 / 30%);
  border-top-color: var(--uilo-color-text-inverse);
  animation: u-loading-spin 0.8s linear infinite;
}

.u-loading__spinner--point {
  position: relative;
  width: 8px;
  height: 8px;
  background: var(--uilo-color-text-inverse);
  animation: u-loading-pulse 1s ease-in-out infinite;
}

.u-loading__spinner--point::before,
.u-loading__spinner--point::after {
  position: absolute;
  top: 0;
  width: 8px;
  height: 8px;
  content:;
  background: var(--uilo-color-text-inverse);
  border-radius: var(--uilo-radius-full);
  opacity: 0.5;
}

.u-loading__spinner--point::before {
  left: calc(-1 * var(--uilo-space-4));
}

.u-loading__spinner--point::after {
  left: var(--uilo-space-4);
}

.u-loading__spinner--sm {
  transform: scale(0.75);
}

.u-loading__spinner--lg {
  transform: scale(1.25);
}

@keyframes u-loading-spin {
  to {
    transform: rotate(360deg);
  }
}

@keyframes u-loading-pulse {
  50% {
    opacity: 0.4;
  }
}

@media (prefers-reduced-motion: reduce) {
  .u-loading__spinner--line,
  .u-loading__spinner--point {
    animation: none;
  }
}
</style>
