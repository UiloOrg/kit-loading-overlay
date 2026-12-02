<script lang="ts">
import type { SpinnerExpose, SpinnerProps } from '@uilo/kit-spinner';

/** 加载指示形态。
 * @en Loading spinner type. */
export type LoadingSpinnerType = 'line' | 'point';

/**
 * 内部加载指示配置。
 * @en Internal loading indicator configuration.
 */
export interface LoadingSpinnerPart {
  /**
   * 指示 props。
   * @en Indicator props.
   */
  props?: Partial<SpinnerProps>;
}

/**
 * 内部组件配置。
 * @en Internal component configuration.
 */
export interface SubComponents {
  /**
   * 内部加载指示。
   * @en Internal loading indicator.
   */
  spinner?: LoadingSpinnerPart;
}

/** 全屏加载属性。
 * @en Loading overlay props. */
export interface Props {
  /** 是否显示。
   * @en Whether the overlay is visible. */
  open?: boolean;
  /** 文案。
   * @en Text. */
  text?: string;
  /**
   * 无文案时的可访问名称。
   * @default 'Loading'
   * @en Accessible name when no text is provided.
   */
  label?: string;
  /**
   * 指示形态。
   * @default 'line'
   * @en Spinner type.
   */
  spinnerType?: LoadingSpinnerType;
  /**
   * 指示尺寸。
   * @default 'md'
   * @en Spinner size.
   */
  spinnerSize?: 'sm' | 'md' | 'lg';
  /** 遮罩背景色。
   * @en Mask background. */
  background?: string;
  /**
   * 延迟显示的毫秒数，避免闪烁。
   * @default 0
   * @en Delay in milliseconds to avoid flicker.
   */
  delay?: number;
  /**
   * 最短展示毫秒数，避免闪断。
   * @default 0
   * @en Minimum visible duration in milliseconds.
   */
  minDuration?: number;
  /**
   * 是否显示遮罩。
   * @default true
   * @en Whether the mask is shown.
   */
  mask?: boolean;
  /**
   * 是否内联渲染（不挂载到 body、不锁滚动），使用绝对定位铺满最近的定位父级。
   * @default false
   * @en Render inline (no body teleport, no scroll lock), absolutely filling the nearest positioned ancestor.
   */
  inline?: boolean;
  /**
   * 内部组件配置。
   * @en Internal component configuration.
   */
  subComponents?: SubComponents;
}

/** 全屏加载事件。
 * @en Loading overlay events. */
export interface Emits {
  /** 打开状态变化。
   * @en Emitted when the open state changes. */
  'update:open': [open: boolean];
  /** 离场完成。
   * @en Emitted when leaving finishes. */
  closed: [];
}

/** 全屏加载暴露。 */
export interface Expose {
  /** 根元素。 */
  root: HTMLElement | null;
  /** 内部组件实例。 */
  subComponents: { spinner: SpinnerExpose | null };
}
</script>

<script setup lang="ts">
import { useScrollLock, useZIndex } from '@uilo/kit-overlay';
import { USpinner } from '@uilo/kit-spinner';
import { mergeSubProps } from '@uilo/kit-sub-components';
import { computed, onBeforeUnmount, ref, watch } from 'vue';
import { useComponentProps } from '@uilo/kit-config';
const rawProps = withDefaults(defineProps<Props>(), {
  spinnerType: 'line',
  spinnerSize: 'md',
  label: 'Loading',
  delay: 0,
  minDuration: 0,
  mask: true,
  inline: false,
  subComponents: () => ({}),
});
const emit = defineEmits<Emits>();
const props = useComponentProps('ULoadingOverlay', rawProps);
const visible = ref(false);
const rootEl = ref<HTMLElement | null>(null);
const spinnerRef = ref<SpinnerExpose | null>(null);

const spinnerProps = computed<Partial<SpinnerProps>>(() =>
  mergeSubProps(props.subComponents?.spinner?.props, {
    variant: props.spinnerType,
    size: props.spinnerSize,
  }),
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
      :aria-label="text ? undefined : label"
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
