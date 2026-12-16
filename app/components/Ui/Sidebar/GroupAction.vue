<template>
  <Primitive
    data-sidebar="group-action"
    data-slot="sidebar-group-action"
    :as="as"
    :as-child="asChild"
    :class="sideBarGroupActionStyles({ class: normalizeClass(props.class) || undefined })"
  >
    <slot />
  </Primitive>
</template>
<script lang="ts">
  import { Primitive } from "reka-ui";
  import type { PrimitiveProps } from "reka-ui";
  import { normalizeClass } from "vue";
  import type { HTMLAttributes } from "vue";

  export const sideBarGroupActionStyles = tv({
    base: "text-sidebar-foreground ring-sidebar-ring hover:bg-sidebar-accent hover:text-sidebar-accent-foreground absolute top-3.5 right-3 flex aspect-square w-5 items-center justify-center rounded-md p-0 outline-hidden transition-transform group-data-[collapsible=icon]:hidden after:absolute after:-inset-2 focus-visible:ring-2 md:after:hidden [&>svg]:size-4 [&>svg]:shrink-0",
  });
</script>
<script setup lang="ts">
  const props = defineProps<
    PrimitiveProps & {
      /** Additional classes to apply to the parent element. */
      class?: HTMLAttributes["class"];
    }
  >();

  defineSlots<{
    /** Icon button next to the group label. */
    default?: () => any;
  }>();
</script>
