<template>
  <component
    :is="elementType"
    :class="
      buttonStyles({
        hasIcon: !!icon,
        disabled: disabled || loading,
        variant: variant,
        size: size,
        class: normalizeClass(props.class) || undefined,
        effect: props.effect,
        skeuomorphic: props.skeuomorphic,
      })
    "
    :disabled="disabled || loading"
    v-bind="forwarded"
    :type="isLink ? undefined : props.type"
  >
    <slot name="iconLeft">
      <div
        v-if="icon && iconPlacement == 'left'"
        class="flex w-0 translate-x-[0%] pr-0 opacity-0 transition-all duration-200 group-hover:w-5 group-hover:translate-x-[0%] group-hover:pr-2 group-hover:opacity-100"
      >
        <Icon :name="icon" class="size-4" />
      </div>
    </slot>
    <slot name="loading">
      <Icon v-if="loading" class="size-4 shrink-0" :name="loadingIcon" />
    </slot>
    <slot>
      <span v-if="text">{{ text }}</span>
    </slot>
    <slot name="iconRight">
      <div
        v-if="icon && iconPlacement == 'right'"
        class="flex w-0 translate-x-full pl-0 opacity-0 transition-all duration-200 group-hover:w-5 group-hover:translate-x-0 group-hover:pl-2 group-hover:opacity-100"
      >
        <Icon :name="icon" class="size-4" />
      </div>
    </slot>
  </component>
</template>

<script lang="ts">
  import { reactiveOmit } from "@vueuse/core";
  import { useForwardProps } from "reka-ui";
  import { normalizeClass } from "vue";
  import type { HtmlHTMLAttributes } from "vue";
  import type { RouteLocationRaw } from "vue-router";

  type NuxtLinkCustomProps = {
    /** Route Location the link should navigate to when clicked on. */
    to?: RouteLocationRaw;
    /** An alias for `to`. If used with `to`, `href` will be ignored. */
    href?: string;
    /**
     * Forces the link to be considered as external (true) or internal (false). This is helpful to
     * handle edge-cases.
     */
    external?: boolean;
    /** Where to display the linked URL, as the name for a browsing context. */
    target?: "_blank" | "_parent" | "_self" | "_top" | (string & {}) | null;
    /**
     * A rel attribute value to apply on the link. Defaults to "noopener noreferrer" for external
     * links.
     */
    rel?: "noopener" | "noreferrer" | "nofollow" | "sponsored" | "ugc" | (string & {}) | null;
    /** If set to true, no rel attribute will be added to the link. */
    noRel?: boolean;
    /** A class to apply to links that have been prefetched. */
    prefetchedClass?: string;
    /** When enabled will prefetch middleware, layouts and payloads of links in the viewport. */
    prefetch?: boolean;
    /**
     * Allows controlling when to prefetch links. By default, prefetch is triggered only on
     * visibility.
     */
    prefetchOn?:
      | "visibility"
      | "interaction"
      | Partial<{
          visibility: boolean;
          interaction: boolean;
        }>;
    /** Escape hatch to disable `prefetch` attribute. */
    noPrefetch?: boolean;
    /**
     * An option to either add or remove trailing slashes in the `href` for this specific link.
     * Overrides the global `trailingSlash` option if provided.
     */
    trailingSlash?: "append" | "remove";
  };

  /** Exported button styles that can be used by other components. */
  export const buttonStyles = tv({
    base: "group focus-visible:border-ring focus-visible:ring-ring/50 aria-invalid:border-destructive aria-invalid:ring-destructive/20 dark:aria-invalid:ring-destructive/40 inline-flex shrink-0 items-center justify-center gap-2 rounded-md text-sm font-medium whitespace-nowrap transition-all outline-none focus-visible:ring-[3px] active:translate-y-px disabled:pointer-events-none disabled:opacity-50 [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4",
    variants: {
      variant: {
        default: "bg-primary text-primary-foreground hover:bg-primary/90 shadow-xs",
        destructive:
          "bg-destructive hover:bg-destructive/90 focus-visible:ring-destructive/20 dark:bg-destructive/60 dark:focus-visible:ring-destructive/40 text-white shadow-xs",
        outline:
          "bg-background hover:bg-accent hover:text-accent-foreground dark:border-input dark:bg-input/30 dark:hover:bg-input/50 border shadow-xs",
        secondary: "bg-secondary text-secondary-foreground hover:bg-secondary/80 shadow-xs",
        ghost: "hover:bg-accent hover:text-accent-foreground dark:hover:bg-accent/50",
        link: "text-primary underline-offset-4 hover:underline",
        gradient:
          "text-primary-foreground bg-[linear-gradient(314deg,color-mix(in_oklch,var(--primary),white_33%),var(--primary))] shadow-xs transition-[filter] hover:brightness-110",
      },
      effect: {
        expandIcon: "group relative gap-0",
        ringHover: "hover:ring-ring/50 transition-all duration-300 hover:ring-3",
        shine:
          "before:animate-shine relative overflow-hidden bg-position-[0s_ease] before:absolute before:inset-0 before:rounded-[inherit] before:bg-[linear-gradient(45deg,transparent_25%,rgba(255,255,255,0.5)_50%,transparent_75%,transparent_100%)] before:bg-size-[250%_250%,100%_100%] before:bg-no-repeat",
        shineHover:
          "relative overflow-hidden before:absolute before:inset-0 before:rounded-[inherit] before:bg-[linear-gradient(45deg,transparent_25%,rgba(255,255,255,0.5)_50%,transparent_75%,transparent_100%)] before:bg-size-[250%_250%,100%_100%] before:bg-position-[200%_0,0_0] before:bg-no-repeat before:transition-[background-position_0s_ease] before:duration-1000 hover:before:bg-position-[-100%_0,0_0]",
        gooeyRight:
          "relative z-0 overflow-hidden duration-500 before:absolute before:inset-0 before:-z-10 before:translate-x-[150%] before:translate-y-[150%] before:scale-[2.5] before:rounded-[100%] before:bg-linear-to-r before:from-white/40 before:transition-transform before:duration-1000 hover:before:translate-x-[0%] hover:before:translate-y-[0%]",
        gooeyLeft:
          "relative z-0 overflow-hidden duration-500 after:absolute after:inset-0 after:-z-10 after:translate-x-[-150%] after:translate-y-[150%] after:scale-[2.5] after:rounded-[100%] after:bg-linear-to-l after:from-white/40 after:transition-transform after:duration-1000 hover:after:translate-x-[0%] hover:after:translate-y-[0%]",
        underline:
          "after:bg-primary relative no-underline! after:absolute after:bottom-2 after:h-px after:w-2/3 after:origin-bottom-left after:scale-x-100 after:transition-transform after:duration-300 after:ease-in-out hover:after:origin-bottom-right hover:after:scale-x-0",
        hoverUnderline:
          "after:bg-primary relative no-underline! after:absolute after:bottom-2 after:h-px after:w-2/3 after:origin-bottom-right after:scale-x-0 after:transition-transform after:duration-300 after:ease-in-out hover:after:origin-bottom-left hover:after:scale-x-100",
        gradientSlideShow:
          "animate-gradient-flow bg-[linear-gradient(-45deg,var(--gradient-lime),var(--gradient-ocean),var(--gradient-wine),var(--gradient-rust))] bg-size-[400%] text-white",
      },
      size: {
        xs: "h-7 gap-1 px-2.5 text-xs has-[>svg]:px-2",
        sm: "h-8 gap-1.5 px-3 has-[>svg]:px-2.5",
        default: "h-9 px-4 py-2 has-[>svg]:px-3",
        lg: "h-10 px-6 has-[>svg]:px-4",
        "icon-xs": "size-7",
        "icon-sm": "size-8",
        icon: "size-9",
        "icon-lg": "size-10",
      },
      disabled: {
        true: "pointer-events-none opacity-50",
      },
      hasIcon: {
        false: "gap-2",
      },
      skeuomorphic: {
        true: "[box-shadow:0px_0px_0px_1px_rgba(0,0,0,0.18)_inset,0px_-2px_0px_0px_rgba(0,0,0,0.05)_inset,var(--shadow-xs)]",
      },
    },
    defaultVariants: {
      variant: "default",
      size: "default",
    },
  });
  export type ButtonVariants = VariantProps<typeof buttonStyles>;
  export type ButtonProps = Partial<NuxtLinkCustomProps> & {
    /** The type for the button. */
    type?: "button" | "submit" | "reset";
    /** Whether the button is disabled. */
    disabled?: boolean;
    /** Whether the button is loading. */
    loading?: boolean;
    /** The action to perform when the button is clicked. */
    onClick?: any;
    /** The element to render the button as. */
    as?: string;
    /** Custom class(es) to add to parent element. */
    class?: HtmlHTMLAttributes["class"];
    /** The variant of the button. */
    variant?: ButtonVariants["variant"];
    /** The size of the button. */
    size?: ButtonVariants["size"];
    /** The effect to apply to the button. */
    effect?: ButtonVariants["effect"];
    /** The text to display in the button. */
    text?: string;
    /**
     * Side of the hover-reveal `icon`.
     *
     * @default "left"
     */
    iconPlacement?: "left" | "right";
    /**
     * Icon that is HIDDEN until the button is hovered; usually paired with `effect="expandIcon"`.
     * For an icon that is always visible, put `<Icon>` in the default slot instead.
     */
    icon?: string;
    /** The icon to display when the button is loading. */
    loadingIcon?: string;
    /** Applies an inset skeuomorphic shadow for a tactile, raised appearance. */
    skeuomorphic?: boolean;
  };

  /**
   * Button or link. Renders `<button type="button">`, or a `NuxtLink` when `to`, `href` or `target`
   * is set.
   *
   * - `variant` sets the colors: `default`, `destructive`, `outline`, `secondary`, `ghost`, `link`,
   *   `gradient`. Animations such as `shine` and `underline` are values of `effect`, not of
   *   `variant`.
   * - The label is the default slot or the `text` prop.
   * - `icon` is HIDDEN until hover. For an icon that is always visible, put it in the default slot:
   *   `<UiButton><Icon name="lucide:plus" /> Add</UiButton>`.
   * - Icon only: `<UiButton size="icon" aria-label="Add"><Icon name="lucide:plus" /></UiButton>`.
   * - `loading` adds a spinner and disables the button.
   * - Set `type="submit"` to submit a form.
   */
  export default {};
</script>

<script setup lang="ts">
  const props = withDefaults(defineProps<ButtonProps>(), {
    type: "button",
    loadingIcon: "line-md:loading-loop",
    iconPlacement: "left",
    loading: false,
  });

  const elementType = computed(() => {
    if (props.as) return props.as;
    if (props.href || props.to || props.target) return resolveComponent("NuxtLink");
    return "button";
  });

  /** `type` belongs to buttons. On an anchor it means a MIME type, so it is left off links. */
  const isLink = computed(() =>
    props.as ? props.as === "a" : Boolean(props.href || props.to || props.target)
  );

  const forwarded = useForwardProps(
    reactiveOmit(
      props,
      "class",
      "text",
      "icon",
      "iconPlacement",
      "size",
      "variant",
      "as",
      "loading",
      "disabled",
      "loadingIcon",
      "effect",
      "skeuomorphic",
      "type"
    )
  );

  defineSlots<{
    /** Content before the label, always visible. Replaces the left hover `icon`. */
    iconLeft?: () => any;
    /** Replaces the loading spinner. It renders whether or not `loading` is set. */
    loading?: () => any;
    /** The label. Replaces `text`. Put a static `<Icon>` here. */
    default?: () => any;
    /** Content after the label, always visible. Replaces the right hover `icon`. */
    iconRight?: () => any;
  }>();
</script>
