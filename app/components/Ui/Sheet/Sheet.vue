<template>
  <DialogRoot v-slot="slotProps" data-slot="sheet" v-bind="forwarded">
    <slot v-bind="slotProps" />
  </DialogRoot>
</template>

<script lang="ts">
  import { DialogRoot, useForwardPropsEmits } from "reka-ui";
  import type { DialogRootEmits, DialogRootProps } from "reka-ui";

  /** Side panel. Compose `UiSheetTrigger as-child` and `UiSheetContent`. Bind with `v-model:open`. */
  export default {};
</script>

<script lang="ts" setup>
  const props = defineProps<DialogRootProps>();
  const emit = defineEmits<DialogRootEmits>();

  const forwarded = useForwardPropsEmits(props, emit);

  defineSlots<{
    /** Trigger and content. */
    default?: (props: { open: boolean; close: () => void }) => any;
  }>();
</script>
