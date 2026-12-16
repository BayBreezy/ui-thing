<template>
  <AutocompleteArrow
    data-slot="autocomplete-arrow"
    v-bind="props"
    :class="styles({ class: normalizeClass(props.class) || undefined })"
  />
</template>

<script lang="ts" setup>
  import { AutocompleteArrow } from "reka-ui";
  import type { ComboboxArrowProps } from "reka-ui";
  import { normalizeClass } from "vue";
  import type { HTMLAttributes } from "vue";

  const props = defineProps<
    ComboboxArrowProps & {
      /** Extra classes for the root element, merged with the built-in styles. */
      class?: HTMLAttributes["class"];
    }
  >();

  const styles = tv({ base: "fill-muted stroke-border" });
</script>
