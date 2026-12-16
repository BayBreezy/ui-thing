<template>
  <TagsInputRoot
    v-slot="slotProps"
    data-slot="tags-input"
    v-bind="forwarded"
    :class="styles({ class: normalizeClass(props.class) || undefined })"
  >
    <slot v-bind="slotProps" />
  </TagsInputRoot>
</template>

<script lang="ts">
  import { TagsInputRoot, useForwardPropsEmits } from "reka-ui";
  import type { AcceptableInputValue, TagsInputRootEmits, TagsInputRootProps } from "reka-ui";
  import { normalizeClass } from "vue";
  import type { HTMLAttributes } from "vue";

  /**
   * Input that collects tags. Render a `UiTagsInputItem` per value, then `UiTagsInputInput`; bind
   * `v-model` to an array.
   */
  export default {};
</script>

<script lang="ts" setup>
  const props = defineProps<
    TagsInputRootProps & {
      /** Extra classes for the root element, merged with the built-in styles. */
      class?: HTMLAttributes["class"];
    }
  >();
  const emits = defineEmits<TagsInputRootEmits>();
  const forwarded = useForwardPropsEmits(reactiveOmit(props, "class"), emits);

  const styles = tv({
    base: [
      "border-input dark:bg-input/30 flex h-9 flex-wrap items-center gap-2 rounded-md border bg-transparent px-1 text-sm shadow-xs",
      "focus-within:border-ring focus-within:ring-ring/50 focus-within:ring-[3px]",
    ],
  });

  defineSlots<{
    /** Tags, input and clear button. */
    default?: (props: { modelValue: AcceptableInputValue[] }) => any;
  }>();
</script>
