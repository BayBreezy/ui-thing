<template>
  <tr data-slot="table-row" :class="styles({ class: normalizeClass(props.class) || undefined })">
    <slot />
  </tr>
</template>

<script lang="ts" setup>
  import { normalizeClass } from "vue";
  import type { HTMLAttributes } from "vue";

  const props = defineProps<{
    /** Extra classes for the root element, merged with the built-in styles. */
    class?: HTMLAttributes["class"];
  }>();

  const styles = tv({
    base: "hover:bg-muted/50 data-[state=selected]:bg-muted border-b transition-colors",
  });

  defineSlots<{
    /** Cells. */
    default?: () => any;
  }>();
</script>
