<template>
  <ComboboxRoot
    v-slot="slotProps"
    data-slot="combobox"
    v-bind="forwarded"
    :class="styles({ class: normalizeClass(props.class) || undefined })"
  >
    <slot v-bind="slotProps" />
  </ComboboxRoot>
</template>

<script lang="ts">
  import { ComboboxRoot, useForwardPropsEmits } from "reka-ui";
  import type { AcceptableValue, ComboboxRootEmits, ComboboxRootProps } from "reka-ui";
  import { normalizeClass } from "vue";
  import type { HTMLAttributes } from "vue";

  /**
   * Searchable select; the value must be one of the options. Compose `UiComboboxAnchor`,
   * `UiComboboxInput` and `UiComboboxContent` with `UiComboboxItem`s.
   */
  export default {};
</script>

<script lang="ts" setup>
  const props = defineProps<
    ComboboxRootProps & {
      /** Extra classes for the root element, merged with the built-in styles. */
      class?: HTMLAttributes["class"];
    }
  >();

  const emits = defineEmits<ComboboxRootEmits>();
  const forwarded = useForwardPropsEmits(reactiveOmit(props, "class"), emits);
  const styles = tv({ base: "relative" });

  defineSlots<{
    /** The anchor, input and content. */
    default?: (props: { open: boolean; modelValue: AcceptableValue | AcceptableValue[] }) => any;
  }>();
</script>
