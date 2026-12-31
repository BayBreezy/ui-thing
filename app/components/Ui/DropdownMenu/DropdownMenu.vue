<template>
  <DropdownMenuRoot v-slot="slotProps" data-slot="dropdown-menu" v-bind="forwarded">
    <slot v-bind="slotProps" />
  </DropdownMenuRoot>
</template>

<script lang="ts">
  import { DropdownMenuRoot, useForwardPropsEmits } from "reka-ui";
  import type { DropdownMenuRootEmits, DropdownMenuRootProps } from "reka-ui";

  /**
   * Menu opened from a button. Compose `UiDropdownMenuTrigger as-child` and `UiDropdownMenuContent`
   * with `UiDropdownMenuItem`s. Handle choices with `@select` on an item.
   */
  export default {};
</script>

<script lang="ts" setup>
  const props = defineProps<DropdownMenuRootProps>();

  const emit = defineEmits<DropdownMenuRootEmits>();
  const forwarded = useForwardPropsEmits(props, emit);

  defineSlots<{
    /** Trigger and content. */
    default?: (props: { open: boolean }) => any;
  }>();
</script>
