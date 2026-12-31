<template>
  <NavigationMenuSub v-slot="slotProps" data-slot="navigation-menu-sub" v-bind="forwarded">
    <slot v-bind="slotProps" />
  </NavigationMenuSub>
</template>

<script lang="ts" setup>
  import { NavigationMenuSub, useForwardPropsEmits } from "reka-ui";
  import type { NavigationMenuSubEmits, NavigationMenuSubProps } from "reka-ui";

  const props = defineProps<NavigationMenuSubProps>();
  const emits = defineEmits<NavigationMenuSubEmits>();
  const forwarded = useForwardPropsEmits(props, emits);

  defineSlots<{
    /** Nested menu. */
    default?: (props: { modelValue: string }) => any;
  }>();
</script>
