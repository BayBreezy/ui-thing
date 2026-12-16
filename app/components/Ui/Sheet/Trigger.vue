<template>
  <DialogTrigger data-slot="sheet-trigger" v-bind="props">
    <slot />
  </DialogTrigger>
</template>

<script lang="ts" setup>
  import { DialogTrigger } from "reka-ui";
  import type { DialogTriggerProps } from "reka-ui";

  const props = defineProps<DialogTriggerProps>();

  defineSlots<{
    /** Element that opens the sheet. Pass `as-child` when it is your own button. */
    default?: () => any;
  }>();
</script>
