<template>
  <CarouselAutoplayToggle v-slot="{ playing }" v-bind="forwarded" as-child>
    <UiButton
      data-slot="reka-carousel-autoplay-toggle"
      size="icon-sm"
      :variant="variant"
      :class="styles({ class: normalizeClass(props.class) || undefined })"
    >
      <slot :playing="playing">
        <Icon :name="playing ? 'lucide:pause' : 'lucide:play'" class="size-4" />
      </slot>
    </UiButton>
  </CarouselAutoplayToggle>
</template>

<script lang="ts" setup>
  import { CarouselAutoplayToggle } from "reka-ui";
  import type { CarouselAutoplayToggleProps } from "reka-ui";
  import { normalizeClass } from "vue";
  import type { HTMLAttributes } from "vue";

  import type { buttonStyles } from "~/components/Ui/Button.vue";

  const props = withDefaults(
    defineProps<
      CarouselAutoplayToggleProps & {
        /** Custom class(es) to add to the element. */
        class?: HTMLAttributes["class"];
        /**
         * The variant of the button.
         *
         * @default "outline"
         */
        variant?: VariantProps<typeof buttonStyles>["variant"];
      }
    >(),
    { variant: "outline" }
  );
  const forwarded = reactiveOmit(props, "class", "variant", "as", "asChild");

  const styles = tv({
    base: "rounded-full",
  });

  defineSlots<{
    /** Replaces the play or pause icon. */
    default?: (props: { playing: boolean }) => any;
  }>();
</script>
