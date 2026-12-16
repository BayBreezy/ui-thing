<template>
  <tbody
    data-slot="table-body"
    :class="styles({ class: normalizeClass(props.class) || undefined })"
  >
    <slot />
  </tbody>
</template>

<script lang="ts" setup>
  import { normalizeClass } from "vue";
  import type { HTMLAttributes } from "vue";

  const props = defineProps<{
    /** Extra classes for the root element, merged with the built-in styles. */
    class?: HTMLAttributes["class"];
  }>();

  const styles = tv({
    base: "[&_tr:last-child]:border-0",
  });

  defineSlots<{
    /** `UiTableRow`s. */
    default?: () => any;
  }>();
</script>
