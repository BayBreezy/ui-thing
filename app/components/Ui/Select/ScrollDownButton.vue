<template>
  <SelectScrollDownButton
    data-slot="select-scroll-down-button"
    :class="styles({ class: normalizeClass(props.class) || undefined })"
    v-bind="forwarded"
  >
    <slot> <Icon :name="icon || 'lucide:chevron-down'" class="size-4" /></slot>
  </SelectScrollDownButton>
</template>

<script lang="ts" setup>
  import { SelectScrollDownButton } from "reka-ui";
  import type { SelectScrollDownButtonProps } from "reka-ui";
  import { normalizeClass } from "vue";
  import type { HTMLAttributes } from "vue";

  const props = defineProps<
    SelectScrollDownButtonProps & {
      /** Icon to render. */
      icon?: string;
      /** Extra classes for the root element, merged with the built-in styles. */
      class?: HTMLAttributes["class"];
    }
  >();
  const forwarded = reactiveOmit(props, "icon");
  const styles = tv({
    base: "flex cursor-default items-center justify-center py-1",
  });

  defineSlots<{
    /** Replaces the icon. */
    default?: () => any;
  }>();
</script>
