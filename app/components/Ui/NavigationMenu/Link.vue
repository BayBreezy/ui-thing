<template>
  <NavigationMenuLink
    :class="styles({ class: normalizeClass(props.class) || undefined })"
    data-slot="navigation-menu-link"
    v-bind="forwarded"
  >
    <slot />
  </NavigationMenuLink>
</template>

<script lang="ts" setup>
  import { NavigationMenuLink, useForwardPropsEmits } from "reka-ui";
  import type { NavigationMenuLinkEmits, NavigationMenuLinkProps } from "reka-ui";
  import { normalizeClass } from "vue";
  import type { HTMLAttributes } from "vue";

  const props = defineProps<
    NavigationMenuLinkProps & {
      /** Extra classes for the root element, merged with the built-in styles. */
      class?: HTMLAttributes["class"];
    }
  >();
  const emits = defineEmits<NavigationMenuLinkEmits>();
  const forwarded = useForwardPropsEmits(props, emits);
  const styles = tv({
    base: "hover:bg-accent hover:text-accent-foreground focus:bg-accent focus:text-accent-foreground focus-visible:ring-ring/50 data-[active=true]:bg-accent/50 data-[active=true]:text-accent-foreground data-[active=true]:hover:bg-accent data-[active=true]:focus:bg-accent [&_svg:not([class*='text-'])]:text-muted-foreground flex flex-col gap-1 rounded-sm p-2 text-sm transition-all outline-none focus-visible:ring-[3px] focus-visible:outline-1 [&_svg:not([class*='size-'])]:size-4",
  });

  defineSlots<{
    /** Link content. */
    default?: () => any;
  }>();
</script>
