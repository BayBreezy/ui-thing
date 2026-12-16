<template>
  <UiSheetPortal :to="to">
    <slot name="overlay">
      <UiSheetOverlay :is-blurred />
    </slot>
    <DialogContent
      data-slot="sheet-content"
      :class="
        styles({
          side,
          isBlurred,
          variant,
          fullscreen,
          translucent: props.translucent,
          class: normalizeClass(props.class) || undefined,
        })
      "
      v-bind="{ ...forwarded, ...$attrs }"
      @interact-outside="onInteractOutside"
    >
      <slot>
        <slot name="header">
          <UiSheetHeader>
            <slot name="title">
              <UiSheetTitle v-if="title" :title="title" />
            </slot>
            <slot name="description">
              <UiSheetDescription v-if="description" :description="description" />
            </slot>
          </UiSheetHeader>
        </slot>
        <slot name="content" />
        <slot name="footer" />
      </slot>
      <slot name="close">
        <UiSheetX :icon="icon" />
      </slot>
    </DialogContent>
  </UiSheetPortal>
</template>

<script lang="ts">
  import { DialogContent, useForwardPropsEmits } from "reka-ui";
  import type { DialogContentEmits, DialogContentProps } from "reka-ui";
  import { normalizeClass } from "vue";
  import type { HTMLAttributes } from "vue";

  /**
   * Panel of a `UiSheet`, from `side` (`left` by default). It includes the overlay, portal and
   * close button. Every sheet needs a title. The default slot REPLACES `title`, `description` and
   * the other slots; use `content` and `footer` to keep the built-in header.
   */
  export default {};
</script>

<script lang="ts" setup>
  defineOptions({ inheritAttrs: false });

  // Toasts live outside the sheet, don't treat interacting with them as an outside click.
  function onInteractOutside(event: Event) {
    const target = (event as CustomEvent).detail?.originalEvent?.target as HTMLElement | null;
    if (target?.closest?.("[data-sonner-toaster]")) event.preventDefault();
  }

  const styles = tv({
    base: "bg-background data-[state=closed]:animate-out data-[state=open]:animate-in fixed z-50 flex flex-col gap-4 shadow-lg transition ease-in-out data-[state=closed]:duration-300 data-[state=open]:duration-500",
    variants: {
      side: {
        top: "data-[state=closed]:slide-out-to-top data-[state=open]:slide-in-from-top inset-x-0 top-0 h-auto border-b",
        bottom:
          "data-[state=closed]:slide-out-to-bottom data-[state=open]:slide-in-from-bottom inset-x-0 bottom-0 h-auto border-t",
        left: "data-[state=closed]:slide-out-to-left data-[state=open]:slide-in-from-left inset-y-0 left-0 h-full w-3/4 border-r sm:max-w-sm",
        right:
          "data-[state=closed]:slide-out-to-right data-[state=open]:slide-in-from-right inset-y-0 right-0 h-full w-3/4 border-l sm:max-w-sm",
      },
      isBlurred: {
        true: "backdrop-blur-sm",
        false: "backdrop-blur-none",
      },
      variant: {
        default: "",
        floating: "rounded-lg border",
      },
      translucent: {
        true: getTranslucentFloatingPanelClasses("background"),
      },
      fullscreen: {
        true: "inset-0 m-0 size-full rounded-none border-0",
        false: "",
      },
    },
    compoundVariants: [
      {
        side: "top",
        variant: "floating",
        class: "inset-x-4 top-4",
      },
      {
        side: "bottom",
        variant: "floating",
        class: "inset-x-4 bottom-4",
      },
      {
        side: "left",
        variant: "floating",
        class: "inset-y-4 left-4 h-[calc(100%-2rem)]",
      },
      {
        side: "right",
        variant: "floating",
        class: "inset-y-4 right-4 h-[calc(100%-2rem)]",
      },
      {
        fullscreen: true,
        side: "left",
        class: "w-full max-w-none sm:max-w-none",
      },
      {
        fullscreen: true,
        side: "right",
        class: "w-full max-w-none sm:max-w-none",
      },
      {
        fullscreen: true,
        variant: "floating",
        class:
          "inset-4 h-[calc(100%-2rem)] max-h-none w-[calc(100%-2rem)] max-w-full rounded-xl border sm:max-h-none sm:max-w-full",
      },
      {
        fullscreen: true,
        side: "top",
        class:
          "data-[state=closed]:slide-out-to-top-20! data-[state=closed]:fade-out data-[state=open]:slide-in-from-top-25! data-[state=open]:fade-in",
      },
      {
        fullscreen: true,
        side: "bottom",
        class:
          "data-[state=closed]:slide-out-to-bottom-20! data-[state=closed]:fade-out data-[state=open]:slide-in-from-bottom-25! data-[state=open]:fade-in",
      },
      {
        fullscreen: true,
        side: "left",
        class:
          "data-[state=closed]:slide-out-to-left-10! data-[state=closed]:fade-out data-[state=open]:fade-in-50 data-[state=open]:slide-in-from-left-15!",
      },
      {
        fullscreen: true,
        side: "right",
        class:
          "data-[state=closed]:slide-out-to-right-10! data-[state=closed]:fade-out data-[state=open]:fade-in-50 data-[state=open]:slide-in-from-right-15!",
      },
    ],
    defaultVariants: {
      side: "left",
      variant: "default",
      fullscreen: false,
    },
  });

  const props = withDefaults(
    defineProps<
      DialogContentProps & {
        /** Custom icon for the close button. */
        icon?: string;
        /** Title text for the sheet header. */
        title?: string;
        /** Description text for the sheet header. */
        description?: string;
        /** Custom class for the sheet content element. */
        class?: HTMLAttributes["class"];
        /**
         * Side from which the sheet will appear.
         *
         * @default "left"
         */

        side?: VariantProps<typeof styles>["side"];
        /**
         * Visual variant of the sheet.
         *
         * @default "default"
         */
        variant?: VariantProps<typeof styles>["variant"];
        /**
         * Whether the sheet should take the full screen.
         *
         * @default false
         */
        fullscreen?: VariantProps<typeof styles>["fullscreen"];
        /** Target element or selector for the sheet portal. */
        to?: string | HTMLElement;
        /**
         * Whether the overlay should have a blur effect.
         *
         * @default true
         */
        isBlurred?: boolean;
        /** Whether to render the content with a translucent surface. */
        translucent?: boolean;
      }
    >(),
    { isBlurred: true }
  );
  const emits = defineEmits<DialogContentEmits>();
  const forwarded = useForwardPropsEmits(
    reactiveOmit(props, [
      "class",
      "icon",
      "title",
      "description",
      "to",
      "side",
      "variant",
      "fullscreen",
      "isBlurred",
      "translucent",
    ]),
    emits
  );

  defineSlots<{
    /** Default slot for custom sheet structure. */
    default: () => any;
    /** Slot for custom overlay content. */
    overlay: () => any;
    /** Slot for custom close button. */
    close: () => any;
    /** Slot for header content (title and description) */
    header: () => any;
    /** Slot for title content. */
    title: () => any;
    /** Slot for description content. */
    description: () => any;
    /** Slot for main content of the sheet. */
    content: () => any;
    /** Slot for footer content of the sheet. */
    footer: () => any;
  }>();
</script>
