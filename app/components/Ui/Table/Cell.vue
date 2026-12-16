<template>
  <td data-slot="table-cell" :class="styles({ class: normalizeClass(props.class) || undefined })">
    <slot />
  </td>
</template>

<script lang="ts" setup>
  import { normalizeClass } from "vue";
  import type { HTMLAttributes } from "vue";

  const props = defineProps<{
    /** Extra classes for the root element, merged with the built-in styles. */
    class?: HTMLAttributes["class"];
  }>();

  const styles = tv({
    base: "p-3 align-middle whitespace-nowrap [&:has([role=checkbox])]:pr-0 *:[[role=checkbox]]:translate-y-[2px]",
  });

  defineSlots<{
    /** Cell content. */
    default?: () => any;
  }>();
</script>
