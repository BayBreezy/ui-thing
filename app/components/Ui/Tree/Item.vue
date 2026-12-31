<template>
  <TreeItem
    ref="root"
    v-slot="slotProps"
    data-slot="tree-item"
    v-bind="forwarded"
    :value="props.value"
    :level="props.level"
  >
    <slot v-bind="slotProps" />
  </TreeItem>
</template>

<script lang="ts" setup generic="T extends Record<string, any>">
  import { TreeItem, useForwardPropsEmits } from "reka-ui";
  import type { TreeItemEmits, TreeItemProps } from "reka-ui";

  const props = defineProps<TreeItemProps<T>>();
  const emit = defineEmits<TreeItemEmits<T>>();

  const forwarded = useForwardPropsEmits(props, emit);

  const root = useTemplateRef<{
    isExpanded: boolean;
    isSelected: boolean;
    isIndeterminate: boolean | undefined;
    isDisabled: boolean;
    handleToggle: () => void;
    handleSelect: () => void;
  }>("root");

  defineExpose({
    /** Whether the node is expanded. */
    isExpanded: computed(() => root.value?.isExpanded),
    /** Whether the node is selected. */
    isSelected: computed(() => root.value?.isSelected),
    /** Whether only some of the children are selected. */
    isIndeterminate: computed(() => root.value?.isIndeterminate),
    /** Whether the node is disabled. */
    isDisabled: computed(() => root.value?.isDisabled),
    /** Expands or collapses the node. */
    handleToggle: () => root.value?.handleToggle(),
    /** Selects or deselects the node. */
    handleSelect: () => root.value?.handleSelect(),
  });

  defineSlots<{
    /** Content of one node. */
    default?: (props: {
      isExpanded: boolean;
      isSelected: boolean;
      isIndeterminate: boolean | undefined;
      isDisabled: boolean;
      handleToggle: () => void;
      handleSelect: () => void;
    }) => any;
  }>();
</script>
