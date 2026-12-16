<template>
  <SelectValue v-slot="slotProps" data-slot="select-value" v-bind="props">
    <slot v-bind="slotProps" />
  </SelectValue>
</template>

<script lang="ts" setup>
  import type { AcceptableValue, SelectValueProps } from "reka-ui";
  import { SelectValue } from "reka-ui";

  const props = defineProps<SelectValueProps>();

  defineSlots<{
    /** Replaces the selected text. */
    default?: (props: {
      selectedLabel: string[];
      modelValue: AcceptableValue | AcceptableValue[] | undefined;
    }) => any;
  }>();
</script>
