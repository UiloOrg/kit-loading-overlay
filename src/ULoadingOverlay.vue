<script setup lang="ts">
import { useScrollLock, useZIndex } from '@uilo/kit-overlay';
import { USpinner, type SpinnerExpose, type SpinnerProps } from '@uilo/kit-spinner';
import { mergeSubProps } from '@uilo/kit-sub-components';
import { computed, onBeforeUnmount, ref, watch } from 'vue';

import { internals } from './internals';

import type { Emits, Props } from './loading.types';

const props = withDefaults(defineProps<Props>(), {
  spinnerType: 'line',
  spinnerSize: 'md',
  delay: 0,
  minDuration: 0,
  mask: true,
  inline: false,
  subComponents: () => ({}),
});
const emit = defineEmits<Emits>();

const visible = ref(false);
const rootEl = ref<HTMLElement | null>(null);
const spinnerRef = ref<SpinnerExpose | null>(null);

const spinnerProps = computed<Partial<SpinnerProps>>(() =>
  mergeSubProps(
    props.subComponents?.spinner?.props,
    { variant: props.spinnerType, size: props.spinnerSize },
    internals.spinner.protectedProps,
  ),
);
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

useScrollLock(computed(() => visible.value && props.mask && !props.inline));
const zIndex = useZIndex(
  'feedback',
  computed(() => visible.value),
);
const overlayStyle = computed<Record<string, string | number> | undefined>(() => {
  const style: Record<string, string | number> = {};
  if (props.mask && props.background) style.background = props.background;
  if (zIndex.value !== undefined) style.zIndex = zIndex.value;
  return Object.keys(style).length > 0 ? style : undefined;
});

onBeforeUnmount(clearTimers);

defineExpose({
  get root(): HTMLElement | null {
    return rootEl.value;
  },
  get subComponents() {
    return { spinner: spinnerRef.value };
  },
});
</script>

<template>
  <Teleport to="body" :disabled="inline">
    <div
      v-if="visible"
      ref="rootEl"
      class="u-loading-overlay"
      :class="{ 'u-loading-overlay--mask': mask, 'is-inline': inline }"
      :style="overlayStyle"
      role="status"
      aria-live="polite"
      :aria-busy="true"
    >
      <div class="u-loading-overlay__content" :class="{ 'is-maskless': !mask }">
        <USpinner
          ref="spinnerRef"
          class="u-loading-overlay__spinner"
          :class="{ 'is-maskless': !mask }"
          v-bind="spinnerProps"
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
  z-index: var(--uilo-z-feedback, 4000);
  display: flex;
  align-items: center;
  justify-content: center;
}

.u-loading-overlay--mask {
  background: rgb(0 0 0 / 32%);
}

.u-loading-overlay.is-inline {
  position: absolute;
  z-index: 1;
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

.u-loading-overlay__content.is-maskless {
  color: var(--uilo-color-text-primary);
}

:global(.u-loading-overlay .u-spinner--line) {
  border-color: rgb(255 255 255 / 30%);
  border-top-color: var(--uilo-color-text-inverse);
}

:global(.u-loading-overlay .u-spinner--line.is-maskless) {
  border-color: var(--uilo-color-border-strong);
  border-top-color: var(--uilo-color-action-primary);
}

:global(.u-loading-overlay .u-spinner--point) {
  color: var(--uilo-color-text-inverse);
}

:global(.u-loading-overlay .u-spinner--point.is-maskless) {
  color: var(--uilo-color-action-primary);
}
</style>
