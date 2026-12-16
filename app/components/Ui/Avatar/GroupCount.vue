<template>
  <Primitive
    data-slot="avatar-group-count"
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

  const props = defineProps<
    PrimitiveProps & {
      /** Custom class(es) to add to the element. */
      class?: any;
    }
  >();

  const forwarded = reactiveOmit(props, "class");
  const styles = tv({
    base: [
      "bg-muted text-muted-foreground ring-background relative flex size-8 shrink-0 items-center justify-center rounded-full text-sm ring-2 group-has-data-[size=lg]/avatar-group:size-10 group-has-data-[size=sm]/avatar-group:size-6 [&>svg]:size-4 group-has-data-[size=lg]/avatar-group:[&>svg]:size-5 group-has-data-[size=sm]/avatar-group:[&>svg]:size-3",
    ],
  });

  defineSlots<{
    /** Count of the avatars not shown, such as `+3`. */
    default?: () => any;
  }>();
</script>
