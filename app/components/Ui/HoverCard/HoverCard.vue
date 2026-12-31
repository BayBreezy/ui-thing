<template>
  <HoverCardRoot v-slot="slotProps" data-slot="hover-card" v-bind="forwarded">
    <slot v-bind="slotProps" />
  </HoverCardRoot>
</template>

<script lang="ts">
  import { HoverCardRoot, useForwardPropsEmits } from "reka-ui";
  import type { HoverCardRootEmits, HoverCardRootProps } from "reka-ui";

  /**
   * Preview card shown on hover. It does not work on touch screens, so never put needed actions
   * only here.
   */
  export default {};
</script>

<script lang="ts" setup>
  const props = withDefaults(defineProps<HoverCardRootProps>(), {
    openDelay: 200,
    closeDelay: 200,
  });

  const emits = defineEmits<HoverCardRootEmits>();
  const forwarded = useForwardPropsEmits(props, emits);

  defineSlots<{
    /** Trigger and content. */
    default?: (props: { open: boolean }) => any;
  }>();
</script>
