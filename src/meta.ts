/** 组件元信息，供文档生成器读取。 */
export const meta = {
  name: 'ULoadingOverlay',
  category: 'feedback',
  since: '0.1.1',
  i18n: {
    'zh-CN': {
      title: '全屏加载',
      description: '全屏加载遮罩：延迟显示、最短时长、滚动锁与命令式 API。',
    },
    'en-US': {
      title: 'Loading overlay',
      description:
        'Full-screen loading overlay with delay, minimum duration, scroll lock and an imperative API.',
    },
  },
} as const;
