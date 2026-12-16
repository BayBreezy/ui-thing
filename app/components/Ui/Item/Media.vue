<template>
  <Primitive
    data-slot="item-media"
    :data-variant="variant"
    v-bind="forwarded"
    :class="itemMediaStyles({ variant, class: normalizeClass(props.class) || undefined })"
  >
    <slot />
  </Primitive>
</template>

<script lang="ts">
  import { Primitive } from "reka-ui";
  import type { PrimitiveProps } from "reka-ui";
  import type { VariantProps } from "tailwind-variants";
  import { normalizeClass } from "vue";
  import type { HTMLAttributes } from "vue";

  const itemMediaStyles = tv({
    base: "flex shrink-0 items-center justify-center gap-2 group-has-data-[slot=item-description]/item:translate-y-0.5 group-has-data-[slot=item-description]/item:self-start [&_svg]:pointer-events-none",

    variants: {
      variant: {
        default: "bg-transparent",
        icon: "bg-muted size-8 rounded-sm border [&_svg:not([class*='size-'])]:size-4",
        image: "size-10 overflow-hidden rounded-sm [&_img]:size-full [&_img]:object-cover",
      },
    },
    defaultVariants: {
      variant: "default",
    },
  });

  export type ItemMediaProps = PrimitiveProps & {
    /**
     * The variant of the item media.
     *
     * @default "default"
     */
    variant?: VariantProps<typeof itemMediaStyles>["variant"];
    /** Additional classes to apply to the parent element. */
    class?: HTMLAttributes["class"];
  };
</script>

<script lang="ts" setup>
  const props = withDefaults(defineProps<ItemMediaProps>(), {
    variant: "default",
  });

  const forwarded = reactiveOmit(props, ["variant", "class"]);

  defineSlots<{
    /** Icon, avatar or image. */
    default?: () => any;
  }>();
</script>
