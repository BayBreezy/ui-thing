<template>
  <MenubarItem
    data-slot="menubar-item"
    v-bind="forwarded"
    :data-inset="inset"
    :data-variant="variant"
    :class="styles({ inset, class: normalizeClass(props.class) || undefined })"
  >
    <slot>
      <slot name="icon">
        <Icon v-if="icon" :name="icon" class="size-4" />
      </slot>
      <slot name="title">
        <span v-if="title" data-slot="menubar-item-title">{{ title }}</span>
      </slot>
    </slot>
    <slot name="shortcut">
      <UiMenubarShortcut v-if="shortcut" :variant data-slot="menubar-item-shortcut">{{
        shortcut
      }}</UiMenubarShortcut>
    </slot>
  </MenubarItem>
</template>

<script lang="ts" setup>
  import { MenubarItem, useForwardPropsEmits } from "reka-ui";
  import type { MenubarItemEmits, MenubarItemProps } from "reka-ui";
  import { normalizeClass } from "vue";
  import type { HTMLAttributes } from "vue";

  const props = defineProps<
    MenubarItemProps & {
      /** Adds left padding to line up with checkable items. */
      inset?: boolean;
      /** Extra classes for the root element, merged with the built-in styles. */
      class?: HTMLAttributes["class"];
      /** Keyboard hint on the right. */
      shortcut?: string;
      /** Text of the item. */
      title?: string;
      /** Icon name shown in the item. */
      icon?: string;
      /** Use `destructive` for actions that delete. */
      variant?: "default" | "destructive";
    }
  >();

  const emits = defineEmits<MenubarItemEmits>();
  const forwarded = useForwardPropsEmits(
    reactiveOmit(props, "class", "inset", "shortcut", "title", "icon", "variant"),
    emits
  );

  const styles = tv({
    base: "focus:bg-accent focus:text-accent-foreground data-[variant=destructive]:text-destructive data-[variant=destructive]:focus:bg-destructive/10 data-[variant=destructive]:focus:text-destructive dark:data-[variant=destructive]:focus:bg-destructive/20 [&_svg:not([class*='text-'])]:text-muted-foreground data-[variant=destructive]:*:[svg]:text-destructive! relative flex cursor-default items-center gap-2 rounded-sm px-2 py-1.5 text-sm outline-hidden select-none data-disabled:pointer-events-none data-disabled:opacity-50 data-[inset=true]:pl-8 [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4",
    variants: {
      inset: {
        true: "pl-8",
      },
    },
  });

  defineSlots<{
    /** Replaces the icon and title. */
    default?: () => any;
    /** Replaces the `icon`. */
    icon?: () => any;
    /** Replaces the `title`. */
    title?: () => any;
    /** Replaces the `shortcut` hint. */
    shortcut?: () => any;
  }>();
</script>
