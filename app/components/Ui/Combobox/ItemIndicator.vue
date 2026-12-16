<template>
  <ComboboxItemIndicator data-slot="combobox-item-indicator" v-bind="forwarded">
    <slot><Icon :name="icon || 'lucide:check'" class="size-4" /></slot>
  </ComboboxItemIndicator>
</template>

<script lang="ts" setup>
  import { ComboboxItemIndicator } from "reka-ui";
  import type { ComboboxItemIndicatorProps } from "reka-ui";

  const props = defineProps<
    ComboboxItemIndicatorProps & {
      /** Icon that marks the selected option. */
      icon?: string;
    }
  >();

  const forwarded = reactiveOmit(props, "icon");

  defineSlots<{
    /** Replaces the indicator icon. */
    default?: () => any;
  }>();
</script>
