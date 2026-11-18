# ULoadingOverlay Loading overlay

> Auto-generated. Edit TSDoc in `src/*.types.ts` or `src/meta.ts`, then run `pnpm docs:gen`.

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
    <button type="button" @click="show">Full screen</button>
    <ULoadingOverlay v-model:open="open" text="Loading…" @closed="open = false" />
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

## Examples

- `BasicDemo.en-US.vue`: Basic usage
- `ImperativeDemo.en-US.vue`: Imperative API

## API

### Props

| Prop           | Type                 | Default  | Description                               |
| -------------- | -------------------- | -------- | ----------------------------------------- |
| `open?`        | `boolean`            | `—`      | Whether the overlay is visible.           |
| `text?`        | `string`             | `—`      | Text.                                     |
| `spinnerType?` | `LoadingSpinnerType` | `'line'` | Spinner type.                             |
| `spinnerSize?` | `'sm'                | 'md'     | 'lg'`                                     | `'md'` | Spinner size. |
| `background?`  | `string`             | `—`      | Mask background.                          |
| `delay?`       | `number`             | `0`      | Delay in milliseconds to avoid flicker.   |
| `minDuration?` | `number`             | `0`      | Minimum visible duration in milliseconds. |
| `mask?`        | `boolean`            | `true`   | Whether the mask is shown.                |

### Events

| Event         | Payload           | Description                          |
| ------------- | ----------------- | ------------------------------------ |
| `update:open` | `[open: boolean]` | Emitted when the open state changes. |
| `closed`      | `[]`              | Emitted when leaving finishes.       |
