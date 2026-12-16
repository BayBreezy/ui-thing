<template>
  <ListboxVirtualizer
    v-slot="{ option }"
    data-slot="listbox-virtualizer"
    v-bind="forwarded"
    :class="styles({ class: normalizeClass(props.class) || undefined })"
  >
    <slot :option="option" />
  </ListboxVirtualizer>
</template>

<script lang="ts" setup>
  import type { AcceptableValue, ListboxVirtualizerProps } from "reka-ui";
  import { ListboxVirtualizer, useForwardProps } from "reka-ui";
  import { normalizeClass } from "vue";
  import type { HTMLAttributes } from "vue";

  const props = defineProps<
    ListboxVirtualizerProps & {
      /** Extra classes for the root element, merged with the built-in styles. */
      class?: HTMLAttributes["class"];
    }
  >();
  const forwarded = useForwardProps(reactiveOmit(props, "class"));

  const styles = tv({
    base: "",
  });

  defineSlots<{
    /** Renders one option of the virtualized list. */
    default?: (props: { option: AcceptableValue }) => any;
  }>();
</script>
