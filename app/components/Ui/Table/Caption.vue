<template>
  <caption
    data-slot="table-caption"
    :class="styles({ class: normalizeClass(props.class) || undefined })"
  >
    <slot />
  </caption>
</template>

<script lang="ts" setup>
  import { normalizeClass } from "vue";
  import type { HTMLAttributes } from "vue";

  const props = defineProps<{
    /** Extra classes for the root element, merged with the built-in styles. */
    class?: HTMLAttributes["class"];
  }>();

  const styles = tv({
    base: "text-muted-foreground mt-4 text-sm",
  });

  defineSlots<{
    /** Caption text. */
    default?: () => any;
  }>();
</script>
