<template>
  <PopoverTrigger data-slot="popover-trigger" v-bind="props">
    <slot />
  </PopoverTrigger>
</template>

<script lang="ts" setup>
  import { PopoverTrigger } from "reka-ui";
  import type { PopoverTriggerProps } from "reka-ui";

  const props = defineProps<PopoverTriggerProps>();

  defineSlots<{
    /** Element that opens the popover. Pass `as-child` when it is your own button. */
    default?: () => any;
  }>();
</script>
