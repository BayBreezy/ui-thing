<template>
  <PopoverClose
    data-slot="popover-x"
    v-bind="forwarded"
    :class="styles({ class: normalizeClass(props.class) || undefined })"
  >
    <slot>
      <Icon :name="icon" class="size-4" />
      <span class="sr-only">{{ srText }}</span>
    </slot>
  </PopoverClose>
</template>

<script lang="ts" setup>
  import { PopoverClose, useForwardProps } from "reka-ui";
  import type { PopoverCloseProps } from "reka-ui";
  import { normalizeClass } from "vue";
  import type { HTMLAttributes } from "vue";

  const props = withDefaults(
    defineProps<
      PopoverCloseProps & {
        /** Extra classes for the root element, merged with the built-in styles. */
        class?: HTMLAttributes["class"];
        /** Icon of the close button. */
        icon?: string;
        /** Screen reader text. */
        srText?: string;
      }
    >(),
    {
      icon: "heroicons:x-mark",
      srText: "Close",
    }
  );
  const forwarded = useForwardProps(reactiveOmit(props, "icon", "srText", "class"));

  const styles = tv({
    base: "ring-offset-background focus:ring-ring data-[state=open]:bg-accent data-[state=open]:text-muted-foreground absolute top-4 right-4 rounded-sm opacity-70 transition-opacity hover:opacity-100 focus:ring-2 focus:ring-offset-2 focus:outline-none disabled:pointer-events-none",
  });

  defineSlots<{
    /** Replaces the icon and screen reader text. */
    default?: () => any;
  }>();
</script>
