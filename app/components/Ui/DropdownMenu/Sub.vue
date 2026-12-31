<template>
  <DropdownMenuSub v-slot="slotProps" data-slot="dropdown-menu-sub" v-bind="forwarded">
    <slot v-bind="slotProps" />
  </DropdownMenuSub>
</template>

<script lang="ts" setup>
  import { DropdownMenuSub, useForwardPropsEmits } from "reka-ui";
  import type { DropdownMenuSubEmits, DropdownMenuSubProps } from "reka-ui";

  const props = defineProps<DropdownMenuSubProps>();
  const emits = defineEmits<DropdownMenuSubEmits>();
  const forwarded = useForwardPropsEmits(props, emits);

  defineSlots<{
    /** `UiDropdownMenuSubTrigger` and `UiDropdownMenuSubContent`. */
    default?: (props: { open: boolean }) => any;
  }>();
</script>
