<template>
  <EditableCancelTrigger v-bind="props">
    <slot />
  </EditableCancelTrigger>
</template>

<script lang="ts" setup>
  import { EditableCancelTrigger } from "reka-ui";
  import type { EditableCancelTriggerProps } from "reka-ui";

  const props = defineProps<EditableCancelTriggerProps>();

  defineSlots<{
    /** Button that discards the edit. */
    default?: () => any;
  }>();
</script>
