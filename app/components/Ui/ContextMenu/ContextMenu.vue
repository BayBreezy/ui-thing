<template>
  <ContextMenuRoot data-slot="context-menu" v-bind="forwarded">
    <slot />
  </ContextMenuRoot>
</template>

<script lang="ts">
  import { ContextMenuRoot, useForwardPropsEmits } from "reka-ui";
  import type { ContextMenuRootEmits, ContextMenuRootProps } from "reka-ui";

  /**
   * Menu opened by right click or long press. Compose `UiContextMenuTrigger` and
   * `UiContextMenuContent`.
   */
  export default {};
</script>

<script lang="ts" setup>
  const props = defineProps<ContextMenuRootProps>();
  const emit = defineEmits<ContextMenuRootEmits>();
  const forwarded = useForwardPropsEmits(props, emit);

  defineSlots<{
    /** Trigger and content. */
    default?: () => any;
  }>();
</script>
