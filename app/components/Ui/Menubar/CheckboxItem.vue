<template>
  <MenubarCheckboxItem
    v-slot="itemState"
    data-slot="menubar-checkbox-item"
    v-bind="forwarded"
    :class="styles({ class: normalizeClass(props.class) || undefined })"
  >
    <span class="pointer-events-none absolute left-2 flex size-3.5 items-center justify-center">
      <UiMenubarItemIndicator>
        <Icon :name="icon || 'lucide:check'" />
      </UiMenubarItemIndicator>
    </span>
    <slot v-bind="itemState">{{ title }}</slot>
    <slot name="shortcut">
      <UiMenubarShortcut v-if="shortcut">{{ shortcut }}</UiMenubarShortcut>
    </slot>
  </MenubarCheckboxItem>
</template>

<script lang="ts" setup>
  import { MenubarCheckboxItem, useForwardPropsEmits } from "reka-ui";
  import type { MenubarCheckboxItemEmits, MenubarCheckboxItemProps } from "reka-ui";
  import { normalizeClass } from "vue";
  import type { HTMLAttributes } from "vue";

  const props = defineProps<
    MenubarCheckboxItemProps & {
      /** Icon that marks a checked item. */
      icon?: string;
      /** Extra classes for the root element, merged with the built-in styles. */
      class?: HTMLAttributes["class"];
      /** Text of the item. */
      title?: string;
      /** Keyboard hint on the right. */
      shortcut?: string;
    }
  >();
  const emits = defineEmits<MenubarCheckboxItemEmits>();

  const forwarded = useForwardPropsEmits(
    reactiveOmit(props, "icon", "class", "title", "shortcut"),
    emits
  );

  const styles = tv({
    base: "focus:bg-accent focus:text-accent-foreground relative flex cursor-default items-center gap-2 rounded-sm py-1.5 pr-2 pl-8 text-sm outline-hidden select-none data-disabled:pointer-events-none data-disabled:opacity-50 [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4",
  });

  defineSlots<{
    /** Replaces the `title` text. */
    default?: (props: {
      checked: boolean | "indeterminate";
      modelValue: boolean | "indeterminate";
    }) => any;
    /** Replaces the `shortcut` hint. */
    shortcut?: () => any;
  }>();
</script>
