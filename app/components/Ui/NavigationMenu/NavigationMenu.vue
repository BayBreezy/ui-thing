<template>
  <NavigationMenuRoot
    v-slot="slotProps"
    data-slot="navigation-menu"
    :class="styles({ class: normalizeClass(props.class) || undefined })"
    v-bind="forwarded"
    :data-viewport="viewport"
  >
    <slot v-bind="slotProps" />
    <slot name="viewport">
      <UiNavigationMenuViewport v-if="viewport" />
    </slot>
  </NavigationMenuRoot>
</template>

<script lang="ts">
  import { NavigationMenuRoot, useForwardPropsEmits } from "reka-ui";
  import type { NavigationMenuRootEmits, NavigationMenuRootProps } from "reka-ui";
  import { normalizeClass } from "vue";
  import type { HTMLAttributes } from "vue";

  /**
   * Site navigation with dropdown panels. Compose `UiNavigationMenuList` > `UiNavigationMenuItem`
   * with `UiNavigationMenuTrigger` and `UiNavigationMenuContent`, or `UiNavigationMenuLink`.
   */
  export default {};
</script>

<script lang="ts" setup>
  const props = withDefaults(
    defineProps<
      NavigationMenuRootProps & {
        /** Custom class(es) to add to the parent. */
        class?: HTMLAttributes["class"];
        /**
         * Whether panels share one animated viewport.
         *
         * @default true
         */
        viewport?: boolean;
      }
    >(),
    {
      viewport: true,
    }
  );
  const emits = defineEmits<NavigationMenuRootEmits>();
  const forwarded = useForwardPropsEmits(reactiveOmit(props, "class"), emits);

  const styles = tv({
    base: "group/navigation-menu relative flex max-w-max flex-1 items-center justify-center",
  });

  defineSlots<{
    /** The list. */
    default?: (props: { modelValue: string }) => any;
    /** Replaces the shared viewport. */
    viewport?: () => any;
  }>();
</script>
