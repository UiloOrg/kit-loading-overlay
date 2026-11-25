# ULoadingOverlay 全屏加载

[English](https://github.com/UiloOrg/kit-loading-overlay/blob/main/README.md) | 简体中文

> 自动生成，请修改组件 `<script>` 块的 TSDoc、`src/i18n/*.json` 文案或 `package.json` 的 `uilo` 后运行 `pnpm docs:gen`。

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
import { ref } from 'vue';

import { ULoadingOverlay } from '@uilo/kit-loading-overlay';

const open = ref(false);
const lgOpen = ref(false);
const masklessOpen = ref(false);

const show = (): void => {
  open.value = true;
  setTimeout(() => {
    open.value = false;
  }, 1200);
};

const showLg = (): void => {
  lgOpen.value = true;
  setTimeout(() => {
    lgOpen.value = false;
  }, 1200);
};

const showMaskless = (): void => {
  masklessOpen.value = true;
  setTimeout(() => {
    masklessOpen.value = false;
  }, 1200);
};
</script>

<template>
  <div class="demo-loading">
    <section class="demo-item">
      <h3 class="demo-item__title">基础遮罩</h3>
      <button type="button" @click="show">显示加载</button>
      <ULoadingOverlay v-model:open="open" text="加载中…" />
    </section>
    <section class="demo-item">
      <h3 class="demo-item__title">大尺寸</h3>
      <button type="button" @click="showLg">显示 lg 加载</button>
      <ULoadingOverlay
        v-model:open="lgOpen"
        text="加载中…"
        :delay="80"
        :min-duration="300"
        spinner-size="lg"
      />
    </section>
    <section class="demo-item">
      <h3 class="demo-item__title">无遮罩</h3>
      <button type="button" @click="showMaskless">显示无遮罩加载</button>
      <ULoadingOverlay v-model:open="masklessOpen" text="加载中…" :mask="false" />
    </section>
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

.demo-item {
  display: grid;
  justify-items: start;
  flex: 1 1 100%;
  gap: var(--uilo-space-2);
  min-width: 0;
}

.demo-item__title {
  margin: 0;
  color: var(--uilo-color-text-secondary);
  font-size: var(--uilo-font-size-13);
  font-weight: var(--uilo-font-weight-medium);
}
</style>
```

## 示例

- `BasicDemo.vue`：基础用法
- `ImperativeDemo.vue`：命令式加载
- `SubComponentsDemo.vue`：指示器内部配置

## API

### 属性

| 属性             | 类型                   | 默认值   | 说明                                                                      |
| ---------------- | ---------------------- | -------- | ------------------------------------------------------------------------- |
| `open?`          | `boolean`              | `—`      | 是否显示。                                                                |
| `text?`          | `string`               | `—`      | 文案。                                                                    |
| `spinnerType?`   | `LoadingSpinnerType`   | `'line'` | 指示形态。                                                                |
| `spinnerSize?`   | `'sm' \| 'md' \| 'lg'` | `'md'`   | 指示尺寸。                                                                |
| `background?`    | `string`               | `—`      | 遮罩背景色。                                                              |
| `delay?`         | `number`               | `0`      | 延迟显示的毫秒数，避免闪烁。                                              |
| `minDuration?`   | `number`               | `0`      | 最短展示毫秒数，避免闪断。                                                |
| `mask?`          | `boolean`              | `true`   | 是否显示遮罩。                                                            |
| `inline?`        | `boolean`              | `false`  | 是否内联渲染（不挂载到 body、不锁滚动），使用绝对定位铺满最近的定位父级。 |
| `subComponents?` | `SubComponents`        | `—`      | 内部组件配置。                                                            |

### 事件

| 事件          | 参数              | 说明           |
| ------------- | ----------------- | -------------- |
| `update:open` | `[open: boolean]` | 打开状态变化。 |
| `closed`      | `[]`              | 离场完成。     |

### 实例方法

| 方法            | 类型                                 | 说明           |
| --------------- | ------------------------------------ | -------------- |
| `root`          | `HTMLElement \| null`                | 根元素。       |
| `subComponents` | `{ spinner: SpinnerExpose \| null }` | 内部组件实例。 |

### 类型定义

#### `LoadingSpinnerType`

加载指示形态。

```ts
'line' | 'point';
```

#### `SubComponents`

内部组件配置。

| 字段       | 类型                 | 默认值 | 说明           |
| ---------- | -------------------- | ------ | -------------- |
| `spinner?` | `LoadingSpinnerPart` | `—`    | 内部加载指示。 |

#### `LoadingSpinnerPart`

内部加载指示配置。

| 字段     | 类型                    | 默认值 | 说明         |
| -------- | ----------------------- | ------ | ------------ |
| `props?` | `Partial<SpinnerProps>` | `—`    | 指示 props。 |
