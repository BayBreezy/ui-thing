<template>
  <Primitive
    :class="styles({ sticky, class: normalizeClass(props.class) || undefined })"
    v-bind="forwarded"
  >
    <slot />
  </Primitive>
</template>

<script lang="ts">
  import { reactiveOmit } from "@vueuse/core";
  import { Primitive, useForwardProps } from "reka-ui";
  import type { PrimitiveProps } from "reka-ui";
  import { normalizeClass } from "vue";
  import type { HTMLAttributes } from "vue";

  /** Header bar. Set `sticky` to keep it at the top. */
  export default {};
</script>

<script lang="ts" setup>
  const props = withDefaults(
    defineProps<
      PrimitiveProps & {
        /** Custom class(es) to add to the parent. */
        class?: HTMLAttributes["class"];
        /** Whether the navbar should be sticky. */
        sticky?: boolean;
      }
    >(),
    {
      as: "header",
    }
  );

  const forwarded = useForwardProps(reactiveOmit(props, "class", "sticky"));

  const styles = tv({
    base: "bg-background/90 z-20 border-b backdrop-blur",
    variants: {
      sticky: {
        true: "sticky top-0",
      },
    },
  });

  defineSlots<{
    /** Content of the bar. */
    default?: () => any;
  }>();
</script>
