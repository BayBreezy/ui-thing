<template>
  <SliderAreaRoot
    v-slot="{ modelValue }"
    data-slot="slider-area"
    v-bind="forwarded"
    :class="styles({ class: normalizeClass(props.class) || undefined })"
  >
    <slot :model-value="modelValue">
      <UiSliderAreaTrack>
        <UiSliderAreaRegion />
      </UiSliderAreaTrack>
      <UiSliderAreaThumb v-for="(_, index) in modelValue?.length ?? 0" :key="index" />
    </slot>
  </SliderAreaRoot>
</template>

<script lang="ts" setup>
  import { SliderAreaRoot, useForwardPropsEmits } from "reka-ui";
  import type { SliderAreaRootEmits, SliderAreaRootProps } from "reka-ui";
  import { normalizeClass } from "vue";
  import type { HTMLAttributes } from "vue";

  const props = defineProps<
    SliderAreaRootProps & {
      /** Custom class(es) to add to the parent. */
      class?: HTMLAttributes["class"];
    }
  >();
  const emits = defineEmits<SliderAreaRootEmits>();
  const forwarded = useForwardPropsEmits(reactiveOmit(props, "class"), emits);

  const styles = tv({
    base: "relative block h-48 w-full touch-none select-none data-disabled:opacity-50",
  });
</script>
