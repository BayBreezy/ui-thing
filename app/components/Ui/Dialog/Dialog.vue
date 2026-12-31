<template>
  <DialogRoot v-slot="slotProps" data-slot="dialog" v-bind="forwarded">
    <slot v-bind="slotProps" />
  </DialogRoot>
</template>

<script lang="ts">
  import { DialogRoot, useForwardPropsEmits } from "reka-ui";
  import type { DialogRootEmits, DialogRootProps } from "reka-ui";

  /**
   * Modal window. Compose `UiDialogTrigger as-child` and `UiDialogContent`. Bind with
   * `v-model:open`. `@update:open` does not fire when you set `open` in code; use `watch`. Use
   * `UiAlertDialog` to confirm destructive actions.
   */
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
