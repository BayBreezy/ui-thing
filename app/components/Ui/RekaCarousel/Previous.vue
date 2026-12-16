<template>
  <CarouselPrevious v-bind="forwarded" as-child>
    <UiButton
      data-slot="reka-carousel-previous"
      :variant="variant"
      :class="styles().base({ class: normalizeClass(props.class) || undefined })"
    >
      <slot>
        <Icon
          :name="icon"
          :class="styles().icon({ class: normalizeClass(props.iconClass) || undefined })"
        />
      </slot>
    </UiButton>
  </CarouselPrevious>
</template>

<script lang="ts" setup>
  import { CarouselPrevious } from "reka-ui";
  import type { CarouselPreviousProps } from "reka-ui";
  import { normalizeClass } from "vue";
  import type { HTMLAttributes } from "vue";

  import type { buttonStyles } from "~/components/Ui/Button.vue";

  const props = withDefaults(
    defineProps<
      CarouselPreviousProps & {
        /** The icon to display in the button. */
        icon?: string;
        /** Custom class(es) to add to the element. */
        class?: HTMLAttributes["class"];
        /** Custom class(es) to add to the icon. */
        iconClass?: HTMLAttributes["class"];
        /**
         * The variant of the button.
         *
         * @default "outline"
         */
        variant?: VariantProps<typeof buttonStyles>["variant"];
      }
    >(),
    {
      icon: "lucide:arrow-left",
      variant: "outline",
    }
  );
  const forwarded = reactiveOmit(props, "class", "icon", "iconClass", "variant", "as", "asChild");

  const styles = tv({
    slots: {
      base: "absolute size-8 touch-manipulation rounded-full p-0 aria-disabled:cursor-default aria-disabled:opacity-50 data-[orientation=horizontal]:top-1/2 data-[orientation=horizontal]:-left-12 data-[orientation=horizontal]:-translate-y-1/2 data-[orientation=vertical]:-top-12 data-[orientation=vertical]:left-1/2 data-[orientation=vertical]:-translate-x-1/2 data-[orientation=vertical]:rotate-90",
      icon: "size-4 text-current rtl:rotate-180",
    },
  });

  defineSlots<{
    /** Replaces the icon. */
    default?: () => any;
  }>();
</script>
