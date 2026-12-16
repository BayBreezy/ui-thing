<template>
  <DropdownMenuGroup data-slot="dropdown-menu-group" v-bind="props">
    <slot />
  </DropdownMenuGroup>
</template>

<script lang="ts" setup>
  import { DropdownMenuGroup } from "reka-ui";
  import type { DropdownMenuGroupProps } from "reka-ui";

  const props = defineProps<DropdownMenuGroupProps>();

  defineSlots<{
    /** A label and its items. */
    default?: () => any;
  }>();
</script>
