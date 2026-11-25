# ULoadingOverlay Loading overlay

English | [简体中文](https://github.com/UiloOrg/kit-loading-overlay/blob/main/README.zh-CN.md)

> Auto-generated. Edit TSDoc in the component `<script>` block, copy in `src/i18n/*.json`, or `uilo` in `package.json`, then run `pnpm docs:gen`.

Full-screen loading overlay with delay, minimum duration, scroll lock and an imperative API.

- Category：Feedback
- Since：0.1.1
- Repository：[UiloOrg/kit-loading-overlay](https://github.com/UiloOrg/kit-loading-overlay)

## Install

```bash
pnpm add @uilo/kit-loading-overlay
```

## Usage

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
      <h3 class="demo-item__title">Basic mask</h3>
      <button type="button" @click="show">Show loading</button>
      <ULoadingOverlay v-model:open="open" text="Loading…" />
    </section>
    <section class="demo-item">
      <h3 class="demo-item__title">Large size</h3>
      <button type="button" @click="showLg">Show large loading</button>
      <ULoadingOverlay
        v-model:open="lgOpen"
        text="Loading…"
        :delay="80"
        :min-duration="300"
        spinner-size="lg"
      />
    </section>
    <section class="demo-item">
      <h3 class="demo-item__title">Maskless</h3>
      <button type="button" @click="showMaskless">Show maskless loading</button>
      <ULoadingOverlay v-model:open="masklessOpen" text="Loading…" :mask="false" />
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

## Examples

- `BasicDemo.en-US.vue`: Basic usage
- `ImperativeDemo.en-US.vue`: Imperative loading
- `SubComponentsDemo.en-US.vue`: Inner spinner config

## API

### Props

| Prop             | Type                   | Default  | Description                                                                                           |
| ---------------- | ---------------------- | -------- | ----------------------------------------------------------------------------------------------------- |
| `open?`          | `boolean`              | `—`      | Whether the overlay is visible.                                                                       |
| `text?`          | `string`               | `—`      | Text.                                                                                                 |
| `spinnerType?`   | `LoadingSpinnerType`   | `'line'` | Spinner type.                                                                                         |
| `spinnerSize?`   | `'sm' \| 'md' \| 'lg'` | `'md'`   | Spinner size.                                                                                         |
| `background?`    | `string`               | `—`      | Mask background.                                                                                      |
| `delay?`         | `number`               | `0`      | Delay in milliseconds to avoid flicker.                                                               |
| `minDuration?`   | `number`               | `0`      | Minimum visible duration in milliseconds.                                                             |
| `mask?`          | `boolean`              | `true`   | Whether the mask is shown.                                                                            |
| `inline?`        | `boolean`              | `false`  | Render inline (no body teleport, no scroll lock), absolutely filling the nearest positioned ancestor. |
| `subComponents?` | `SubComponents`        | `—`      | Subcomponent configuration.                                                                           |

### Events

| Event         | Payload           | Description                          |
| ------------- | ----------------- | ------------------------------------ |
| `update:open` | `[open: boolean]` | Emitted when the open state changes. |
| `closed`      | `[]`              | Emitted when leaving finishes.       |

### Exposed API

| Method          | Type                                 | Description |
| --------------- | ------------------------------------ | ----------- |
| `root`          | `HTMLElement \| null`                | —           |
| `subComponents` | `{ spinner: SpinnerExpose \| null }` | —           |

### Type definitions

#### `LoadingSpinnerType`

Loading spinner type.

```ts
'line' | 'point';
```

#### `SubComponents`

内部组件配置。

| Field      | Type                 | Default | Description    |
| ---------- | -------------------- | ------- | -------------- |
| `spinner?` | `LoadingSpinnerPart` | `—`     | 内部加载指示。 |

#### `LoadingSpinnerPart`

内部加载指示配置。

| Field    | Type                    | Default | Description  |
| -------- | ----------------------- | ------- | ------------ |
| `props?` | `Partial<SpinnerProps>` | `—`     | 指示 props。 |
