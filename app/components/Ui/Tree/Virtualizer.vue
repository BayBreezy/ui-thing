<template>
  <TreeVirtualizer v-slot="slotProps" data-slot="tree-virtualizer" v-bind="forwarded">
    <slot v-bind="slotProps" />
  </TreeVirtualizer>
</template>

<script lang="ts" setup>
  import type { VirtualItem, Virtualizer } from "@tanstack/vue-virtual";
  import { TreeVirtualizer, useForwardPropsEmits } from "reka-ui";
  import type { FlattenedItem, TreeVirtualizerProps } from "reka-ui";

  const props = defineProps<TreeVirtualizerProps>();
  const forwarded = useForwardPropsEmits(props);

  defineSlots<{
    /** Renders one visible node. */
    default?: (props: {
      item: FlattenedItem<Record<string, any>>;
      virtualizer: Virtualizer<Element | Window, Element>;
      virtualItem: VirtualItem;
    }) => any;
  }>();
</script>
