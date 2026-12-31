<template>
  <ProgressRoot
    v-slot="slotProps"
    data-slot="progress"
    v-bind="{ ...forwarded, ...$attrs }"
    :class="styles({ class: normalizeClass(props.class) || undefined })"
  >
    <slot v-bind="slotProps">
      <UiProgressIndicator
        :style="{ transform: `translateX(-${100 - ((modelValue || 0) / max) * 100}%)` }"
      />
    </slot>
  </ProgressRoot>
</template>

<script lang="ts">
  import { ProgressRoot, useForwardPropsEmits } from "reka-ui";
  import type { ProgressRootEmits, ProgressRootProps } from "reka-ui";
  import { normalizeClass } from "vue";
  import type { HTMLAttributes } from "vue";

  /**
   * Progress bar. `v-model` goes from 0 to `max` (100), unlike `UiCircularProgress` which takes 0
   * to 1.
   */
  export default {};
</script>

<script lang="ts" setup>
  defineOptions({ inheritAttrs: false });
  const props = withDefaults(
    defineProps<
      ProgressRootProps & {
        /** Custom class(es) to add to the parent. */
        class?: HTMLAttributes["class"];
      }
    >(),
    {
      max: 100,
      modelValue: 0,
    }
  );

  const emits = defineEmits<ProgressRootEmits>();
  const forwarded = useForwardPropsEmits(reactiveOmit(props, "class"), emits);

  const styles = tv({
    base: "bg-primary/20 relative h-2 w-full overflow-hidden rounded-full",
  });

  defineSlots<{
    /** Replaces the indicator. */
    default?: (props: { modelValue: ProgressRootProps["modelValue"] }) => any;
  }>();
</script>
