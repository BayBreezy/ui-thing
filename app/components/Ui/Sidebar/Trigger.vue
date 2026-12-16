<template>
  <UiButton
    :title="label"
    data-sidebar="trigger"
    data-slot="sidebar-trigger"
    variant="ghost"
    size="icon"
    :class="sideBarTriggerStyles({ class: normalizeClass(props.class) || undefined })"
    @click="toggleSidebar"
  >
    <slot v-bind="{ state }">
      <Icon v-if="icon" :name="icon" />
      <span class="sr-only">{{ label }}</span>
    </slot>
  </UiButton>
</template>

<script lang="ts">
  import { normalizeClass } from "vue";
  import type { HTMLAttributes } from "vue";

  export const sideBarTriggerStyles = tv({
    base: "size-7",
  });
</script>

<script setup lang="ts">
  const props = withDefaults(
    defineProps<{
      /**
       * The icon to display in the trigger.
       *
       * @default "lucide:panel-left"
       */
      icon?: string;
      /** Additional classes to apply to the parent element. */
      class?: HTMLAttributes["class"];
      /**
       * The label for the trigger.
       *
       * @default "Toggle Sidebar"
       */
      label?: string;
    }>(),
    {
      icon: "lucide:panel-left",
      label: "Toggle Sidebar",
    }
  );

  const { toggleSidebar, state } = useSidebar();

  defineSlots<{
    /** Replaces the icon and label. */
    default?: (props: { state: "expanded" | "collapsed" }) => any;
  }>();
</script>
