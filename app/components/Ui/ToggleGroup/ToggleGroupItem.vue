<template>
  <ToggleGroupItem
    v-slot="slotProps"
    data-slot="toggle-group-item"
    v-bind="forwarded"
    :class="toggleStyles({ class: normalizeClass(props.class) || undefined, size, variant })"
  >
    <slot v-bind="slotProps">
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
    default?: (props: {
      modelValue: boolean;
      state: "on" | "off";
      pressed: boolean;
      disabled: boolean;
    }) => any;
  }>();
</script>
