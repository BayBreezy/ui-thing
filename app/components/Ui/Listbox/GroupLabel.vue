<template>
  <ListboxGroupLabel
    data-slot="listbox-group-label"
    v-bind="forwarded"
    :class="styles({ class: normalizeClass(props.class) || undefined })"
  >
    <slot />
  </ListboxGroupLabel>
</template>

<script lang="ts" setup>
  import { ListboxGroupLabel, useForwardProps } from "reka-ui";
  import type { ListboxGroupLabelProps } from "reka-ui";
  import { normalizeClass } from "vue";
  import type { HTMLAttributes } from "vue";

  const props = defineProps<
    ListboxGroupLabelProps & {
      /** Extra classes for the root element, merged with the built-in styles. */
      class?: HTMLAttributes["class"];
    }
  >();
  const forwarded = useForwardProps(reactiveOmit(props, "class"));

  const styles = tv({
    base: "py-1.5 pr-8 pl-1 text-sm font-semibold",
  });

  defineSlots<{
    /** Heading of a group. */
    default?: () => any;
  }>();
</script>
