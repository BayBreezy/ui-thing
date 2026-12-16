<template>
  <CollapsibleRoot v-slot="slotProps" data-slot="collapsible" v-bind="forwarded">
    <slot v-bind="slotProps" />
  </CollapsibleRoot>
</template>

<script lang="ts">
  import { CollapsibleRoot, useForwardPropsEmits } from "reka-ui";
  import type { CollapsibleRootEmits, CollapsibleRootProps } from "reka-ui";

  /**
   * Panel that shows and hides its content. Compose `UiCollapsibleTrigger` and
   * `UiCollapsibleContent`.
   */
  export default {};
</script>

<script lang="ts" setup>
  const props = defineProps<CollapsibleRootProps>();

  const emit = defineEmits<CollapsibleRootEmits>();

  const forwarded = useForwardPropsEmits(props, emit);

  defineSlots<{
    /** The trigger and content. */
    default?: (props: { open: boolean }) => any;
  }>();
</script>
