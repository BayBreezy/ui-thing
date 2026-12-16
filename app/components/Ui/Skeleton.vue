<template>
  <Primitive
    data-slot="skeleton"
    :class="styles({ loading, class: normalizeClass(props.class) || undefined })"
    v-bind="forwarded"
  >
    <slot />
  </Primitive>
</template>

<script lang="ts">
  import { Primitive } from "reka-ui";
  import type { PrimitiveProps } from "reka-ui";
  import { normalizeClass } from "vue";
  import type { HTMLAttributes } from "vue";

  /** Pulsing placeholder. Size it with `class`. */
  export default {};
</script>

<script lang="ts" setup>
  const styles = tv({
    base: "bg-muted animate-pulse rounded-md",
    variants: {
      loading: { true: "cursor-wait", false: "cursor-default" },
    },
  });

  const props = withDefaults(
    defineProps<
      PrimitiveProps & {
        /** Custom class(es) to add to parent element. */
        class?: HTMLAttributes["class"];
        /** Whether the skeleton is loading. */
        loading?: boolean;
      }
    >(),
    {
      as: "div",
    }
  );

  const forwarded = reactiveOmit(props, "class", "loading");

  defineSlots<{
    /** Content the placeholder takes its size from. */
    default?: () => any;
  }>();
</script>
