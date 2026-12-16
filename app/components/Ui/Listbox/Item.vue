<template>
  <ListboxItem
    v-slot="itemState"
    data-slot="listbox-item"
    v-bind="forwarded"
    :class="styles({ class: normalizeClass(props.class) || undefined })"
  >
    <slot v-bind="itemState" />
    <span class="absolute right-2 flex h-3.5 w-3.5 items-center justify-center">
      <UiListboxItemIndicator :icon="icon" />
    </span>
  </ListboxItem>
</template>

<script lang="ts" setup>
  import { ListboxItem, useForwardPropsEmits } from "reka-ui";
  import type { ListboxItemEmits, ListboxItemProps } from "reka-ui";
  import { normalizeClass } from "vue";
  import type { HTMLAttributes } from "vue";

  const props = defineProps<
    ListboxItemProps & {
      /** Extra classes for the root element, merged with the built-in styles. */
      class?: HTMLAttributes["class"];
      /** Icon that marks the selected option. */
      icon?: string;
    }
  >();
  const emits = defineEmits<ListboxItemEmits>();
  const forwarded = useForwardPropsEmits(reactiveOmit(props, "class", "icon"), emits);

  const styles = tv({
    base: "focus:bg-accent focus:text-accent-foreground data-highlighted:ring-border relative flex w-full cursor-pointer items-center rounded-sm py-2 pr-8 pl-3 text-sm outline-none select-none data-disabled:pointer-events-none data-disabled:opacity-50 data-highlighted:ring-1",
  });

  defineSlots<{
    /** Content of the option. */
    default?: (props: { selected: boolean }) => any;
  }>();
</script>
