<template>
  <DropdownMenuTrigger data-slot="dropdown-menu-trigger" v-bind="props">
    <slot />
  </DropdownMenuTrigger>
</template>

<script lang="ts" setup>
  import { DropdownMenuTrigger } from "reka-ui";
  import type { DropdownMenuTriggerProps } from "reka-ui";

  const props = defineProps<DropdownMenuTriggerProps>();

  defineSlots<{
    /** Element that opens the menu. Pass `as-child` when it is your own button. */
    default?: () => any;
  }>();
</script>
