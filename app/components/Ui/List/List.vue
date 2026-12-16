<template>
  <Primitive
    :class="styles({ class: normalizeClass(props.class) || undefined })"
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

  /** Simple list. Compose `UiListItem`, `UiListContent`, `UiListTitle` and `UiListSubtitle`. */
  export default {};
</script>

<script lang="ts" setup>
  const props = withDefaults(
    defineProps<
      PrimitiveProps & {
        /** Custom class(es) to add to the parent. */
        class?: HTMLAttributes["class"];
      }
    >(),
    {
      as: "ul",
    }
  );
  const forwarded = reactiveOmit(props, "class");
  const styles = tv({
    base: "w-full py-2",
  });

  defineSlots<{
    /** List items. */
    default?: () => any;
  }>();
</script>
