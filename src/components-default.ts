import type {
  Props as ULoadingOverlayProps,
  Emits as ULoadingOverlayEmits,
} from './ULoadingOverlay.vue';
import type { UiloComponentDefault } from '@uilo/kit-config';

declare module '@uilo/kit-config' {
  interface UiloComponentDefaults {
    ULoadingOverlay?: UiloComponentDefault<ULoadingOverlayProps, ULoadingOverlayEmits, object>;
  }
}
