<template>
  <DialogClose data-slot="sheet-close" v-bind="props">
    <slot />
  </DialogClose>
</template>

<script lang="ts" setup>
  import { DialogClose } from "reka-ui";
  import type { DialogCloseProps } from "reka-ui";

  const props = defineProps<DialogCloseProps>();

  defineSlots<{
    /** Element that closes the sheet. Pass `as-child` when it is your own button. */
    default?: () => any;
  }>();
</script>
