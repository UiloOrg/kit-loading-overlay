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
  min-height: var(--uilo-size-160);
  border: var(--uilo-size-1) solid var(--uilo-color-border-subtle);
  border-radius: var(--uilo-radius-md);
}
</style>
