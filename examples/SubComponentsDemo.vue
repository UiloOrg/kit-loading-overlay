<script setup lang="ts">
import { ULoadingOverlay } from '@uilo/kit-loading-overlay';
</script>

<template>
  <div class="loading-sub">
    <ULoadingOverlay
      open
      inline
      text="内部 spinner 配置"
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
