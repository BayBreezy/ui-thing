<template>
  <AutocompleteRoot
    ref="root"
    v-slot="slotProps"
    data-slot="autocomplete"
    v-bind="forwarded"
    :class="styles({ class: normalizeClass(props.class) || undefined })"
  >
    <slot v-bind="slotProps" />
  </AutocompleteRoot>
</template>

<script lang="ts">
  import { AutocompleteRoot, useForwardPropsEmits } from "reka-ui";
  import type {
    AutocompleteRootEmits,
    AutocompleteRootProps,
    AcceptableValue,
    ListboxHighlightItemOptions,
  } from "reka-ui";
  import { normalizeClass } from "vue";
  import type { HTMLAttributes } from "vue";

  /**
   * Text input with suggestions; any typed text is a valid value. Use `UiCombobox` when the value
   * must be one of the options. Compose `UiAutocompleteAnchor`, `UiAutocompleteInput` and
   * `UiAutocompleteContent` with `UiAutocompleteItem`s.
   */
  export default {};
</script>

<script lang="ts" setup>
  const props = defineProps<
    AutocompleteRootProps & {
      /** Extra classes for the root element, merged with the built-in styles. */
      class?: HTMLAttributes["class"];
    }
  >();

  const emits = defineEmits<AutocompleteRootEmits>();
  const forwarded = useForwardPropsEmits(reactiveOmit(props, "class"), emits);
  const styles = tv({ base: "relative" });

  const root = useTemplateRef<{
    filtered: { count: number; items: Map<string, number>; groups: Set<string> };
    highlightedElement: HTMLElement | undefined;
    highlightItem?: (value: AcceptableValue, options?: ListboxHighlightItemOptions) => void;
    highlightFirstItem?: () => void;
    highlightSelected?: (event?: Event, scroll?: boolean) => Promise<void>;
  }>("root");

  defineExpose({
    /** The options and groups that match the typed text. */
    filtered: computed(() => root.value?.filtered),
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
  });

  defineSlots<{
    /** The anchor, input and content. */
    default?: (props: { open: boolean; modelValue: string }) => any;
  }>();
</script>
