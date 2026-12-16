<template>
  <ul
    data-slot="sidebar-menu-sub"
    data-sidebar="menu-badge"
    :class="sideBarMenuSubStyles({ class: normalizeClass(props.class) || undefined })"
  >
    <slot />
  </ul>
</template>

<script lang="ts">
  import { normalizeClass } from "vue";
  import type { HTMLAttributes } from "vue";

  export const sideBarMenuSubStyles = tv({
    base: [
      "border-sidebar-border mx-3.5 flex min-w-0 translate-x-px flex-col gap-1 border-l px-2.5 py-0.5",
      "group-data-[collapsible=icon]:hidden",
    ],
  });
</script>

<script setup lang="ts">
  const props = defineProps<{
    /** Additional classes to apply to the parent element. */
    class?: HTMLAttributes["class"];
  }>();

  defineSlots<{
    /** `UiSidebarMenuSubItem`s. */
    default?: () => any;
  }>();
</script>
