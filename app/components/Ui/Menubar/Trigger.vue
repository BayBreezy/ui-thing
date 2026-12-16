<template>
  <MenubarTrigger
    data-slot="menubar-trigger"
    :class="styles({ class: normalizeClass(props.class) || undefined })"
    v-bind="forwarded"
  >
    <slot />
  </MenubarTrigger>
</template>

<script lang="ts" setup>
  import { MenubarTrigger } from "reka-ui";
  import type { MenubarTriggerProps } from "reka-ui";
  import { normalizeClass } from "vue";
  import type { HTMLAttributes } from "vue";

  const props = defineProps<
    MenubarTriggerProps & {
      /** Custom class(es) to add to the parent. */
      class?: HTMLAttributes["class"];
    }
  >();
  const forwarded = reactiveOmit(props, "class");
  const styles = tv({
    base: "focus:bg-accent focus:text-accent-foreground data-[state=open]:bg-accent data-[state=open]:text-accent-foreground flex items-center rounded-sm px-2 py-1 text-sm font-medium outline-hidden select-none",
  });

  defineSlots<{
    /** Name of the menu. */
    default?: () => any;
  }>();
</script>
