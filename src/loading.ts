import { createImperative, type ImperativeHandle } from '@uilo/kit-overlay';

import ULoadingOverlay from './ULoadingOverlay.vue';

import type { Props } from './ULoadingOverlay.vue';

/** 命令式打开全屏加载；返回句柄，单例由调用方持有。 */
export const showLoadingOverlay = (props: Props = {}): ImperativeHandle<Props> => {
  const controller = createImperative<Props>({
    component: ULoadingOverlay,
    dischargeEvent: 'closed',
  });
  controller.show({ props: { ...props, open: true } });
  return {
    get root() {
      return controller.root;
    },
    update: controller.update,
    close: controller.close,
    destroy: controller.destroy,
  };
};
