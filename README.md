# ULoadingOverlay 全屏加载

> 自动生成，请修改 `src/*.types.ts` 的 TSDoc 或 `src/meta.ts` 后运行 `pnpm docs:gen`。

全屏加载遮罩：延迟显示、最短时长、滚动锁与命令式 API。

- 分类：反馈
- 起始版本：0.1.1
- 仓库：[UiloOrg/kit-loading-overlay](https://github.com/UiloOrg/kit-loading-overlay)

## 安装

```bash
pnpm add @uilo/kit-loading-overlay
```

## 使用

```vue
<script setup lang="ts">
import { ULoadingOverlay } from '@uilo/kit-loading-overlay';
import { ref } from 'vue';

const open = ref(false);
const show = (): void => {
  open.value = true;
  setTimeout(() => {
    open.value = false;
  }, 1200);
};
</script>

<template>
  <div class="demo-loading">
    <button type="button" @click="show">全屏加载</button>
    <ULoadingOverlay v-model:open="open" text="加载中…" @closed="open = false" />
  </div>
</template>

<style scoped>
.demo-loading button {
  padding: var(--uilo-space-2) var(--uilo-space-3);
  cursor: pointer;
  background: var(--uilo-color-bg-subtle);
  border: 1px solid var(--uilo-color-border-default);
  border-radius: var(--uilo-radius-md);
}
</style>
```

## 示例

- `BasicDemo.vue`：基础用法
- `ImperativeDemo.vue`：ImperativeDemo

## API

### 属性

| 属性           | 类型                 | 默认值   | 说明                         |
| -------------- | -------------------- | -------- | ---------------------------- |
| `open?`        | `boolean`            | `—`      | 是否显示。                   |
| `text?`        | `string`             | `—`      | 文案。                       |
| `spinnerType?` | `LoadingSpinnerType` | `'line'` | 指示形态。                   |
| `spinnerSize?` | `'sm'                | 'md'     | 'lg'`                        | `'md'` | 指示尺寸。 |
| `background?`  | `string`             | `—`      | 遮罩背景色。                 |
| `delay?`       | `number`             | `0`      | 延迟显示的毫秒数，避免闪烁。 |
| `minDuration?` | `number`             | `0`      | 最短展示毫秒数，避免闪断。   |
| `mask?`        | `boolean`            | `true`   | 是否显示遮罩。               |

### 事件

| 事件          | 参数              | 说明           |
| ------------- | ----------------- | -------------- |
| `update:open` | `[open: boolean]` | 打开状态变化。 |
| `closed`      | `[]`              | 离场完成。     |
