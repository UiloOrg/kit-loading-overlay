import { defineUiloConfig } from '@uilo/config/docs';
import { component } from '@uilo/config/rules';

export default defineUiloConfig({
  rules: component,
  docs: {
    package: {
      kind: 'component',
      name: 'ULoadingOverlay',
      slug: 'loading-overlay',
      siteId: 'kit',
      sitePath: 'components/loading-overlay',
      category: { 'zh-CN': '反馈', 'en-US': 'Feedback' },
      since: '1.0.1',
      examplesOrder: ['BasicDemo', 'ImperativeDemo', 'SubComponentsDemo'],
      readmeBanner: {
        light: '/brand/uilo-kit-lockup.svg',
        dark: '/brand/uilo-kit-lockup-dark.svg',
        alt: 'Uilo Kit',
        width: 168,
      },
    },
  },
});
