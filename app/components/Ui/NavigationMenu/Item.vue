<template>
  <NavigationMenuItem
    :class="styles({ class: normalizeClass(props.class) || undefined })"
    data-slot="navigation-menu-item"
    v-bind="props"
  >
    <slot />
  </NavigationMenuItem>
</template>

<script lang="ts" setup>
  import { NavigationMenuItem } from "reka-ui";
  import type { NavigationMenuItemProps } from "reka-ui";
  import { normalizeClass } from "vue";
  import type { HTMLAttributes } from "vue";

  const styles = tv({ base: "relative" });

  const props = defineProps<
    NavigationMenuItemProps & {
      /** Extra classes for the root element, merged with the built-in styles. */
      class?: HTMLAttributes["class"];
    }
  >();

  defineSlots<{
    /** A trigger with content, or a link. */
    default?: () => any;
  }>();
</script>
