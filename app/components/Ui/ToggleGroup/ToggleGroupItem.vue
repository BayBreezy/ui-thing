<template>
  <ToggleGroupItem
    data-slot="toggle-group-item"
    v-bind="forwarded"
    :class="toggleStyles({ class: normalizeClass(props.class) || undefined, size, variant })"
  >
    <slot>
      <Icon v-if="icon" class="size-4" :name="icon" />
    </slot>
  </ToggleGroupItem>
</template>

<script lang="ts" setup>
  import { ToggleGroupItem, useForwardProps } from "reka-ui";
  import type { ToggleGroupItemProps } from "reka-ui";
  import { normalizeClass } from "vue";
  import type { HTMLAttributes } from "vue";

  import { toggleStyles } from "../Toggle.vue";

  const props = defineProps<
    ToggleGroupItemProps & {
      /** Custom class to add to the toggle. */
      class?: HTMLAttributes["class"];
      /** Icon to display. */
      icon?: string;
      /** Variant of the toggle. */
      variant?: VariantProps<typeof toggleStyles>["variant"];
      /** Size of the toggle. */
      size?: VariantProps<typeof toggleStyles>["size"];
    }
  >();

  const forwarded = useForwardProps(reactiveOmit(props, "class", "icon", "variant", "size"));

  defineSlots<{
    /** Replaces the icon. */
    default?: () => any;
  }>();
</script>
