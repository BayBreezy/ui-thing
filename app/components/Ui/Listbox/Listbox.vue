<template>
  <ListboxRoot
    ref="root"
    v-slot="{ modelValue }"
    data-slot="listbox"
    v-bind="forwarded"
    :class="styles({ class: normalizeClass(props.class) || undefined })"
  >
    <slot :model-value="modelValue" />
  </ListboxRoot>
</template>

<script lang="ts">
  import { ListboxRoot, useForwardPropsEmits } from "reka-ui";
  import type {
    AcceptableValue,
    ListboxRootEmits,
    ListboxRootProps,
    ListboxHighlightItemOptions,
  } from "reka-ui";
  import { normalizeClass } from "vue";
  import type { HTMLAttributes } from "vue";

  /**
   * Always visible list of selectable options. Compose `UiListboxContent` with `UiListboxItem`s;
   * bind with `v-model`.
   */
  export default {};
</script>

<script lang="ts" setup>
  const props = defineProps<
    ListboxRootProps & {
      /** Extra classes for the root element, merged with the built-in styles. */
      class?: HTMLAttributes["class"];
    }
  >();
  const emits = defineEmits<ListboxRootEmits>();
  const forwarded = useForwardPropsEmits(reactiveOmit(props, "class"), emits);

  const styles = tv({
    base: "relative flex flex-col gap-4",
  });

  const root = useTemplateRef<{
    highlightedElement: HTMLElement | null;
    highlightItem: (value: AcceptableValue, options?: ListboxHighlightItemOptions) => void;
    highlightFirstItem: () => void;
    highlightSelected: (event?: Event, scroll?: boolean) => Promise<void>;
    getItems: (
      includeDisabledItem?: boolean
    ) => Array<{ ref: HTMLElement; value: AcceptableValue }>;
  }>("root");

  defineExpose({
    /** The highlighted option element. */
    highlightedElement: computed(() => root.value?.highlightedElement),
    /** Highlights the option with this value. */
    highlightItem: (value: AcceptableValue, options?: ListboxHighlightItemOptions) =>
      root.value?.highlightItem?.(value, options),
    /** Highlights the first option. */
    highlightFirstItem: () => root.value?.highlightFirstItem?.(),
    /** Highlights the selected option. */
    highlightSelected: (event?: Event, scroll?: boolean) =>
      root.value?.highlightSelected?.(event, scroll),
    /** The rendered options with their values, in DOM order. */
    getItems: (includeDisabledItem?: boolean) => root.value?.getItems(includeDisabledItem) ?? [],
  });

  defineSlots<{
    /** Filter and content. */
    default?: (props: { modelValue: AcceptableValue | AcceptableValue[] | undefined }) => any;
  }>();
</script>
