<template>
  <UiTooltipProvider v-bind="props">
    <TooltipRoot v-slot="slotProps" data-slot="tooltip" v-bind="{ ...forwarded, ...$attrs }">
      <slot v-bind="slotProps">
        <slot v-bind="slotProps" name="trigger" />
        <slot v-bind="slotProps" name="content" />
      </slot>
    </TooltipRoot>
  </UiTooltipProvider>
</template>

<script lang="ts">
  import { TooltipRoot, useForwardPropsEmits } from "reka-ui";
  import type { TooltipProviderProps, TooltipRootEmits, TooltipRootProps } from "reka-ui";

  /**
   * Hint shown on hover or focus. Compose `UiTooltipTrigger as-child` and `UiTooltipContent`. A
   * provider is included.
   */
  export default {};
</script>

<script lang="ts" setup>
  defineOptions({ inheritAttrs: false });

  const props = withDefaults(defineProps<TooltipRootProps & TooltipProviderProps>(), {
    delayDuration: 0,
  });

  const emits = defineEmits<TooltipRootEmits>();

  const forwarded = useForwardPropsEmits(props, emits);

  defineSlots<{
    /** Trigger and content. */
    default?: (props: { open: boolean }) => any;
    /** Used only when there is no default slot. */
    trigger?: (props: { open: boolean }) => any;
    /** Used only when there is no default slot. */
    content?: (props: { open: boolean }) => any;
  }>();
</script>
