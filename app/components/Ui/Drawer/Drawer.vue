<template>
  <DrawerRoot v-slot="slotProps" v-bind="forwarded">
    <slot v-bind="slotProps" />
  </DrawerRoot>
</template>

<script lang="ts">
  import { DrawerRoot, useForwardPropsEmits } from "reka-ui";
  import type { DrawerRootEmits, DrawerRootProps } from "reka-ui";

  /**
   * Panel that slides in from an edge and can be swiped away. Compose `UiDrawerTrigger` and
   * `UiDrawerContent`. Use `UiSheet` when swiping is not needed.
   */
  export default {};
</script>

<script lang="ts" setup>
  const props = defineProps<DrawerRootProps>();
  const emits = defineEmits<DrawerRootEmits>();
  const forwarded = useForwardPropsEmits(props, emits);

  defineSlots<{
    /** Trigger and content. */
    default?: (props: { open: boolean; close: () => void }) => any;
  }>();
</script>
