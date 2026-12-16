<template>
  <div
    v-if="shown"
    data-slot="alert"
    :class="
      alertStyles().base({ variant, filled, class: normalizeClass(props.class) || undefined })
    "
  >
    <slot :props="props" name="icon">
      <Icon
        v-if="icon"
        data-slot="alert-icon"
        :name="icon"
        :class="
          alertStyles().icon({
            variant,
            filled,
            class: normalizeClass(props.iconClass) || undefined,
            hasTitle,
          })
        "
      />
    </slot>
    <div data-slot="alert-content" :class="alertStyles().content({ variant, filled })">
      <slot :props="props">
        <slot name="title">
          <UiAlertTitle v-if="title" :title="title" />
        </slot>
        <slot name="description">
          <UiAlertDescription v-if="description" :description="description" />
        </slot>
      </slot>
    </div>
  </div>
</template>

<script lang="ts">
  import { normalizeClass } from "vue";
  import type { HTMLAttributes } from "vue";

  export type AlertProps = {
    /** Custom class to add to the `Alert` parent. */
    class?: HTMLAttributes["class"];
    /** Classes to add to the icon. */
    iconClass?: HTMLAttributes["class"];
    /** Whether the alert should have a filled/colored background. */
    filled?: boolean;
    /**
     * Whether or not the `Alert` is shown.
     *
     * @default true
     */
    modelValue?: boolean;
    /** The variant of the `Alert` */
    variant?: VariantProps<typeof alertStyles>["variant"];
    /** The title that is passed to the `AlertTitle` component. */
    title?: string;
    /** The description that is passed to the `AlertDescription` component. */
    description?: string;
    /** The icon that should be displayed. */
    icon?: string;
  };

  export const alertStyles = tv({
    slots: {
      base: "relative flex w-full gap-3 rounded-lg border p-4",
      icon: "size-4 shrink-0",
      content: "grow",
    },
    variants: {
      variant: {
        default: {
          base: "bg-background text-foreground shadow-xs",
          icon: "text-foreground",
        },
        destructive: {
          base: "border-destructive/50 text-destructive dark:border-destructive",
          icon: "text-destructive",
        },
        info: {
          base: "border-blue-500/50 text-blue-600",
          icon: "text-blue-600",
        },
        success: {
          base: "border-emerald-500/50 text-emerald-600",
          icon: "text-emerald-500",
        },
        warning: {
          base: "border-amber-500/50 text-amber-600",
          icon: "text-amber-600",
        },
      },
      filled: {
        true: {},
      },
      hasTitle: {
        true: {},
        false: { icon: "mt-0.5" },
      },
    },
    defaultVariants: {
      variant: "default",
      filled: false,
    },
    compoundVariants: [
      {
        filled: true,
        variant: "default",
        class: { base: "bg-muted/50 text-foreground", icon: "text-foreground" },
      },
      {
        filled: true,
        variant: "destructive",
        class: {
          base: "bg-destructive text-destructive-foreground shadow-xs",
          icon: "text-destructive-foreground",
        },
      },
      {
        filled: true,
        variant: "info",
        class: { base: "bg-blue-500 text-blue-50 shadow-xs", icon: "text-blue-50" },
      },
      {
        filled: true,
        variant: "success",
        class: { base: "bg-emerald-500 text-emerald-50 shadow-xs", icon: "text-emerald-50" },
      },
      {
        filled: true,
        variant: "warning",
        class: { base: "bg-amber-500 text-amber-50 shadow-xs", icon: "text-amber-50" },
      },
    ],
  });

  /**
   * Inline message. Use the props: `<UiAlert variant="destructive" icon="lucide:circle-alert"
   * title="Payment failed" description="Update your card." />` `variant` is `default`,
   * `destructive`, `info`, `success` or `warning`; add `filled` for a solid background. The icon
   * goes in `icon` or the `#icon` slot. A child `<Icon>` lands in the text column. The default slot
   * REPLACES `title` and `description`. To add content under them, use `#description`. It has no
   * `role`: add `role="alert"` or `role="status"` when it appears after an action.
   */
  export default {};
</script>

<script lang="ts" setup>
  const props = withDefaults(defineProps<AlertProps>(), {
    modelValue: true,
    variant: "default",
  });

  const slots = useSlots();
  const hasTitle = computed(() => !!props.title || !!slots.title);

  const shown = defineModel<boolean>({ default: true }); // eslint-disable-line vue/no-dupe-keys

  defineSlots<{
    /** Replaces the icon on the left. Without it, set the `icon` prop. */
    icon?: (props: {
      props: AlertProps & { modelValue: boolean; variant: NonNullable<AlertProps["variant"]> };
    }) => any;
    /**
     * Replaces the whole text column. When used, `title` and `description` (props and slots) are
     * not rendered.
     */
    default?: (props: {
      props: AlertProps & { modelValue: boolean; variant: NonNullable<AlertProps["variant"]> };
    }) => any;
    /** Replaces the title, under the default slot. */
    title?: () => any;
    /** Replaces the description. Use it for rich text under the title. */
    description?: () => any;
  }>();
</script>
