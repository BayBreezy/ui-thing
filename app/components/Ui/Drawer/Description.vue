<template>
  <DrawerDescription
    data-slot="drawer-description"
    v-bind="props"
    :class="styles({ class: normalizeClass(props.class) || undefined })"
  >
    <slot>
      {{ props.text }}
    </slot>
  </DrawerDescription>
</template>

<script lang="ts" setup>
  import { DrawerDescription } from "reka-ui";
  import type { DrawerDescriptionProps } from "reka-ui";
  import { normalizeClass } from "vue";
  import type { HTMLAttributes } from "vue";

  interface Props extends DrawerDescriptionProps {
    /** Custom class(es) to add to the parent. */
    class?: HTMLAttributes["class"];
    /** The text content of the description. */
    text?: string;
  }

  const props = defineProps<Props>();

  const styles = tv({ base: "text-muted-foreground text-sm" });

  defineSlots<{
    /** Replaces the `text`. */
    default?: () => any;
  }>();
</script>
