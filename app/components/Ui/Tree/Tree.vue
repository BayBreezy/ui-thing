<template>
  <TreeRoot v-slot="slotProps" data-slot="tree" v-bind="forwarded">
    <slot v-bind="slotProps" />
  </TreeRoot>
</template>

<script lang="ts">
  import { TreeRoot, useForwardPropsEmits } from "reka-ui";
  import type { FlattenedItem, TreeRootEmits, TreeRootProps } from "reka-ui";

  /**
   * Tree view. Pass `items` and `get-key`, then render a `UiTreeItem` for each entry of
   * `flattenItems`: `<UiTreeItem v-for="item in flattenItems" :key="item._id"
   * v-bind="item.bind">`.
   */
  export default {};
</script>

<script lang="ts" setup>
  const props = defineProps<TreeRootProps>();
  const emit = defineEmits<TreeRootEmits>();

  const forwarded = useForwardPropsEmits(props, emit);

  defineSlots<{
    /** The rows. */
    default?: (props: {
      flattenItems: FlattenedItem<Record<string, any>>[];
      modelValue: any;
      expanded: string[];
    }) => any;
  }>();
</script>
