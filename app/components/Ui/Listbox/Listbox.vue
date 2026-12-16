<template>
  <ListboxRoot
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
  import type { AcceptableValue, ListboxRootEmits, ListboxRootProps } from "reka-ui";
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

  defineSlots<{
    /** Filter and content. */
    default?: (props: { modelValue: AcceptableValue | AcceptableValue[] | undefined }) => any;
  }>();
</script>
