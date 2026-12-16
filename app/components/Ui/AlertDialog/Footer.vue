<template>
  <Primitive
    data-slot="alert-dialog-footer"
    :class="styles({ class: normalizeClass(props.class) || undefined })"
    v-bind="forwarded"
  >
    <slot />
  </Primitive>
</template>

<script lang="ts" setup>
  import { Primitive } from "reka-ui";
  import type { PrimitiveProps } from "reka-ui";
  import { normalizeClass } from "vue";
  import type { HTMLAttributes } from "vue";

  const props = withDefaults(
    defineProps<
      PrimitiveProps & {
        /** Custom class(es) to add to the element. */
        class?: HTMLAttributes["class"];
      }
    >(),
    {
      as: "div",
      class: undefined,
    }
  );

  const forwarded = reactiveOmit(props, "class");
  const styles = tv({
    base: "bg-muted/50 -mx-4 -mb-4 flex flex-col-reverse gap-2 rounded-b-xl border-t p-4 group-data-[size=sm]/alert-dialog-content:grid group-data-[size=sm]/alert-dialog-content:grid-cols-2 sm:flex-row sm:justify-end",
  });

  defineSlots<{
    /** The cancel and action buttons. */
    default?: () => any;
  }>();
</script>
