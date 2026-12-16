<template>
  <ContextMenuPortal data-slot="context-menu-portal" v-bind="props">
    <slot />
  </ContextMenuPortal>
</template>

<script lang="ts" setup>
  import { ContextMenuPortal } from "reka-ui";
  import type { ContextMenuPortalProps } from "reka-ui";

  const props = defineProps<ContextMenuPortalProps>();

  defineSlots<{
    /** Content to render in the portal. */
    default?: () => any;
  }>();
</script>
