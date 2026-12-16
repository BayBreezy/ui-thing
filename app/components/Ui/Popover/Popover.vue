<template>
  <PopoverRoot data-slot="popover" v-bind="forwarded">
    <slot />
  </PopoverRoot>
</template>

<script lang="ts">
  import { PopoverRoot, useForwardPropsEmits } from "reka-ui";
  import type { PopoverRootEmits, PopoverRootProps } from "reka-ui";

  /** Floating panel opened by a click. Compose `UiPopoverTrigger as-child` and `UiPopoverContent`. */
  export default {};
</script>

<script lang="ts" setup>
  const props = defineProps<PopoverRootProps>();
  const emits = defineEmits<PopoverRootEmits>();

  const forwarded = useForwardPropsEmits(props, emits);

  defineSlots<{
    /** Trigger and content. */
    default?: () => any;
  }>();
</script>
