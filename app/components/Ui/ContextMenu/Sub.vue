<template>
  <ContextMenuSub v-slot="slotProps" data-slot="context-menu-sub" v-bind="forwarded">
    <slot v-bind="slotProps" />
  </ContextMenuSub>
</template>

<script lang="ts" setup>
  import { ContextMenuSub, useForwardPropsEmits } from "reka-ui";
  import type { ContextMenuSubEmits, ContextMenuSubProps } from "reka-ui";

  const props = defineProps<ContextMenuSubProps>();
  const emits = defineEmits<ContextMenuSubEmits>();

  const forwarded = useForwardPropsEmits(props, emits);

  defineSlots<{
    /** `UiContextMenuSubTrigger` and `UiContextMenuSubContent`. */
    default?: (props: { open: boolean }) => any;
  }>();
</script>
