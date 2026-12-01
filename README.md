# ULoadingOverlay Loading overlay

English | [简体中文](https://github.com/UiloOrg/kit-loading-overlay/blob/main/README.zh-CN.md)

> Auto-generated. Edit TSDoc in the component `<script>` block, copy in `src/i18n/*.json`, or `uilo` in `package.json`, then run `pnpm docs:gen`.

Full-screen loading overlay with delay, minimum duration, scroll lock and an imperative API.

- Category：Feedback
- Since：0.1.1
- Repository：[UiloOrg/kit-loading-overlay](https://github.com/UiloOrg/kit-loading-overlay)
- Documentation：[uilo.dev/components/loading-overlay](https://uilo.dev/components/loading-overlay)

## Install

```bash
pnpm add @uilo/kit-loading-overlay
```

## Usage

```ts
import { ULoadingOverlay } from '@uilo/kit-loading-overlay';
```

## Examples

### Basic usage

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

### Imperative loading

```vue
<script setup lang="ts">
import { onBeforeUnmount, ref } from 'vue';

import { showLoadingOverlay, type LoadingOverlayProps } from '@uilo/kit-loading-overlay';

import type { ImperativeHandle } from '@uilo/kit-overlay';

const status = ref('Idle');
let handle: ImperativeHandle<LoadingOverlayProps> | null = null;

const start = (): void => {
  status.value = 'Loading';
  handle = showLoadingOverlay({ text: 'Imperative loading…', spinnerType: 'point' });
  setTimeout(() => {
    handle?.close();
    handle = null;
    status.value = 'Done';
  }, 1200);
};

onBeforeUnmount(() => {
  handle?.destroy();
  handle = null;
});
</script>

<template>
  <div class="demo-imperative">
    <section class="demo-item">
      <h3 class="demo-item__title">Imperative call</h3>
      <button type="button" @click="start">Imperative loading</button>
      <span class="demo-status">{{ status }}</span>
    </section>
  </div>
</template>

<style scoped>
.demo-imperative {
  display: flex;
  gap: var(--uilo-space-3);
  align-items: center;
}

.demo-imperative button {
  padding: var(--uilo-space-2) var(--uilo-space-3);
  cursor: pointer;
  background: var(--uilo-color-bg-subtle);
  border: 1px solid var(--uilo-color-border-default);
  border-radius: var(--uilo-radius-md);
}

.demo-status {
  color: var(--uilo-color-text-muted);
  font-size: var(--uilo-font-size-12);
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

### Inner spinner config

```vue
<script setup lang="ts">
import { ULoadingOverlay } from '@uilo/kit-loading-overlay';
</script>

<template>
  <div class="loading-sub">
    <ULoadingOverlay
      open
      inline
      text="Inner spinner config"
      :sub-components="{ spinner: { props: { color: 'var(--uilo-color-state-danger)' } } }"
    />
  </div>
</template>

<style scoped>
.loading-sub {
  position: relative;
  min-height: 160px;
  border: 1px solid var(--uilo-color-border-subtle);
  border-radius: var(--uilo-radius-md);
}
</style>
```

## API

### Props

| Prop             | Type                   | Default     | Description                                                                                           |
| ---------------- | ---------------------- | ----------- | ----------------------------------------------------------------------------------------------------- |
| `open?`          | `boolean`              | `—`         | Whether the overlay is visible.                                                                       |
| `text?`          | `string`               | `—`         | Text.                                                                                                 |
| `label?`         | `string`               | `'Loading'` | Accessible name when no text is provided.                                                             |
| `spinnerType?`   | `LoadingSpinnerType`   | `'line'`    | Spinner type.                                                                                         |
| `spinnerSize?`   | `'sm' \| 'md' \| 'lg'` | `'md'`      | Spinner size.                                                                                         |
| `background?`    | `string`               | `—`         | Mask background.                                                                                      |
| `delay?`         | `number`               | `0`         | Delay in milliseconds to avoid flicker.                                                               |
| `minDuration?`   | `number`               | `0`         | Minimum visible duration in milliseconds.                                                             |
| `mask?`          | `boolean`              | `true`      | Whether the mask is shown.                                                                            |
| `inline?`        | `boolean`              | `false`     | Render inline (no body teleport, no scroll lock), absolutely filling the nearest positioned ancestor. |
| `subComponents?` | `SubComponents`        | `—`         | Subcomponent configuration.                                                                           |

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

Internal component configuration.

| Field      | Type                 | Default | Description                 |
| ---------- | -------------------- | ------- | --------------------------- |
| `spinner?` | `LoadingSpinnerPart` | `—`     | Internal loading indicator. |

#### `LoadingSpinnerPart`

Internal loading indicator configuration.

| Field    | Type                    | Default | Description      |
| -------- | ----------------------- | ------- | ---------------- |
| `props?` | `Partial<SpinnerProps>` | `—`     | Indicator props. |
