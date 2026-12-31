<template>
  <PinInputRoot
    v-slot="slotProps"
    data-slot="pin-input"
    v-bind="forwarded"
    :class="styles({ class: normalizeClass(props.class) || undefined })"
  >
    <slot v-bind="slotProps">
      <template v-for="(input, k) in inputCount" :key="k">
        <UiPinInputInput :aria-invalid :index="k" />
        <template v-if="k < inputCount - 1">
          <span v-if="separator" class="text-muted-foreground">{{ separator }}</span>
        </template>
      </template>
    </slot>
  </PinInputRoot>
</template>

<script lang="ts">
  import { PinInputRoot, useForwardPropsEmits } from "reka-ui";
  import type { PinInputRootEmits, PinInputRootProps } from "reka-ui";
  import { normalizeClass } from "vue";
  import type { HTMLAttributes } from "vue";

  /**
   * One time code input. `<UiPinInput v-model="code" :input-count="6" />` renders the boxes. With
   * `type="number"` the values are numbers, so check completeness with `code.length`.
   */
  export default {};
</script>

<script lang="ts" setup>
  const props = withDefaults(
    defineProps<
      PinInputRootProps & {
        /** Custom class(es) to apply to the parent element. */
        class?: HTMLAttributes["class"];
        /** The number of inputs to render. @default 4. */
        inputCount?: number;
        /** The separator to render between inputs. @default undefined. */
        separator?: string;
        /** Whether the input should be marked as invalid for accessibility purposes. */
        ariaInvalid?: boolean;
      }
    >(),
    {
      inputCount: 4,
    }
  );

  const emits = defineEmits<PinInputRootEmits>();

  const forwarded = useForwardPropsEmits(
    reactiveOmit(props, "class", "inputCount", "separator"),
    emits
  );
  const styles = tv({
    base: "flex items-center gap-2",
  });

  defineSlots<{
    /** Replaces the boxes and separators. */
    default?: (props: { modelValue: PinInputRootProps["modelValue"] }) => any;
  }>();
</script>
