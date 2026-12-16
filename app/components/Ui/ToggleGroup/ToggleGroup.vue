<template>
  <ToggleGroupRoot
    v-slot="{ modelValue }"
    data-slot="toggle-group"
    v-bind="forwarded"
    :class="styles({ class: normalizeClass(props.class) || undefined })"
  >
    <slot :model-value="modelValue" />
  </ToggleGroupRoot>
</template>

<script lang="ts">
  import { ToggleGroupRoot, useForwardPropsEmits } from "reka-ui";
  import type { AcceptableValue, ToggleGroupRootEmits, ToggleGroupRootProps } from "reka-ui";
  import { normalizeClass } from "vue";
  import type { HTMLAttributes } from "vue";

  import type { ToggleVariants } from "../Toggle.vue";

  /**
   * Set of toggles. `type` is `single` (default) or `multiple`. Add `UiToggleGroupItem`s with a
   * `value`.
   */
  export default {};
</script>

<script lang="ts" setup>
  const props = withDefaults(
    defineProps<
      ToggleGroupRootProps & {
        /** Custom class to add to the parent. */
        class?: HTMLAttributes["class"];
        /** Visual style of all items. */
        variant?: ToggleVariants["variant"];
        /** Size of all items. */
        size?: ToggleVariants["size"];
      }
    >(),
    {
      type: "single",
    }
  );

  const emit = defineEmits<ToggleGroupRootEmits>();
  const forwarded = useForwardPropsEmits(reactiveOmit(props, "class", "variant", "size"), emit);

  const styles = tv({
    base: "flex items-center justify-center gap-1",
  });

  provide("toggleGroup", { variant: props.variant, size: props.size });

  defineSlots<{
    /** The items. */
    default?: (props: { modelValue: AcceptableValue | AcceptableValue[] | undefined }) => any;
  }>();
</script>
