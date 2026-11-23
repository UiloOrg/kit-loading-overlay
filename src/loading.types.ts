import type { SpinnerExpose, SpinnerProps } from '@uilo/kit-spinner';

/** 加载指示形态。
 * @en Loading spinner type. */
export type LoadingSpinnerType = 'line' | 'point';

/** 内部加载指示配置。 */
export interface LoadingSpinnerPart {
  /** 指示 props。 */
  props?: Partial<SpinnerProps>;
}

/** 内部组件配置。 */
export interface SubComponents {
  /** 内部加载指示。 */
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
  /** 内部组件配置。 */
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
