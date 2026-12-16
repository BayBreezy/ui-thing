<template>
  <DropdownMenuCheckboxItem
    v-slot="itemState"
    data-slot="dropdown-menu-checkbox-item"
    v-bind="forwarded"
    :class="styles({ class: normalizeClass(props.class) || undefined })"
  >
    <span class="text-primary absolute left-2 flex size-3.5 items-center justify-center">
      <UiDropdownMenuItemIndicator icon="lucide:check" />
    </span>
    <slot v-bind="itemState">
      <span v-if="title">{{ title }}</span>
    </slot>
    <slot name="shortcut">
      <UiDropdownMenuShortcut v-if="shortcut">{{ shortcut }}</UiDropdownMenuShortcut>
    </slot>
  </DropdownMenuCheckboxItem>
</template>

<script lang="ts" setup>
  import { DropdownMenuCheckboxItem, useForwardPropsEmits } from "reka-ui";
  import type { DropdownMenuCheckboxItemEmits, DropdownMenuCheckboxItemProps } from "reka-ui";
  import { normalizeClass } from "vue";
  import type { HTMLAttributes } from "vue";

  const props = defineProps<
    DropdownMenuCheckboxItemProps & {
      /** Custom class(es) to add to the parent. */
      class?: HTMLAttributes["class"];
      /** The shortcut text to display. */
      shortcut?: string;
      /** The title text to display. */
      title?: string;
    }
  >();
  const emits = defineEmits<DropdownMenuCheckboxItemEmits>();
  const forwarded = useForwardPropsEmits(reactiveOmit(props, "title", "shortcut", "class"), emits);

  const styles = tv({
    base: "focus:bg-accent focus:text-accent-foreground data-highlighted:bg-accent data-highlighted:text-accent-foreground relative flex cursor-pointer items-center gap-2 rounded-sm py-1.5 pr-2 pl-8 text-sm outline-hidden select-none data-disabled:pointer-events-none data-disabled:opacity-50 [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4",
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
