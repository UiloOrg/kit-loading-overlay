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
      since: '0.1.1',
      examplesOrder: ['BasicDemo', 'ImperativeDemo', 'SubComponentsDemo'],
      readmeBanner: {
        light: './assets/uilo-kit-lockup.svg',
        dark: './assets/uilo-kit-lockup-dark.svg',
        alt: 'Uilo Kit',
        width: 168,
      },
    },
  },
});
