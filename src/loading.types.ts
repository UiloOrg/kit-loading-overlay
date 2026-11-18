/** 加载指示形态。
 * @en Loading spinner type. */
export type LoadingSpinnerType = 'line' | 'point';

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
