<template>
  <CollapsibleTrigger data-slot="collapsible-trigger" v-bind="forwarded">
    <slot />
  </CollapsibleTrigger>
</template>

<script lang="ts" setup>
  import { CollapsibleTrigger, useForwardProps } from "reka-ui";
  import type { CollapsibleTriggerProps } from "reka-ui";

  const props = defineProps<CollapsibleTriggerProps>();
  const forwarded = useForwardProps(props);

  defineSlots<{
    /** Element that toggles the content. Pass `as-child` when it is your own button. */
    default?: () => any;
  }>();
</script>
