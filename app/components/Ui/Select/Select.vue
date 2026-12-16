<template>
  <SelectRoot v-slot="slotProps" data-slot="select" v-bind="forwarded">
    <slot v-bind="slotProps" />
  </SelectRoot>
</template>

<script lang="ts">
  import { SelectRoot, useForwardPropsEmits } from "reka-ui";
  import type { AcceptableValue, SelectRootEmits, SelectRootProps } from "reka-ui";

  /**
   * Dropdown select. Compose `UiSelectTrigger` and `UiSelectContent` with `UiSelectItem`s; bind
   * with `v-model`. Item values cannot be an empty string.
   */
  export default {};
</script>

<script lang="ts" setup>
  const props = defineProps<SelectRootProps>();

  const emits = defineEmits<SelectRootEmits>();

  const forwarded = useForwardPropsEmits(props, emits);

  defineSlots<{
    /** Trigger and content. */
    default?: (props: {
      modelValue: AcceptableValue | AcceptableValue[] | undefined;
      open: boolean;
    }) => any;
  }>();
</script>
