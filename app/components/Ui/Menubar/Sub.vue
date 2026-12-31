<template>
  <MenubarSub v-slot="slotProps" data-slot="menubar-sub" v-bind="forwarded">
    <slot v-bind="slotProps" />
  </MenubarSub>
</template>

<script lang="ts" setup>
  import { MenubarSub, useForwardPropsEmits } from "reka-ui";
  import type { MenubarSubEmits, MenubarSubProps } from "reka-ui";

  const props = defineProps<MenubarSubProps>();
  const emits = defineEmits<MenubarSubEmits>();
  const forwarded = useForwardPropsEmits(props, emits);

  defineSlots<{
    /** `UiMenubarSubTrigger` and `UiMenubarSubContent`. */
    default?: (props: { open: boolean }) => any;
  }>();
</script>
