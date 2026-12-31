<template>
  <SplitterPanel
    v-bind="forwarded"
    ref="forwardRef"
    v-slot="{ isCollapsed, isExpanded }: { isCollapsed: boolean; isExpanded: boolean }"
  >
    <slot :is-collapsed="isCollapsed" :is-expanded="isExpanded" />
  </SplitterPanel>
</template>

<script lang="ts" setup>
  import { SplitterPanel, useForwardPropsEmits } from "reka-ui";
  import type { SplitterPanelEmits, SplitterPanelProps } from "reka-ui";

  const props = withDefaults(defineProps<SplitterPanelProps>(), {});

  const forwardRef = ref<InstanceType<typeof SplitterPanel>>();
  const emit = defineEmits<
    SplitterPanelEmits & {
      /** Fired on mount with the panel instance. */
      ready: [value: InstanceType<typeof SplitterPanel>];
    }
  >();

  const forwarded = useForwardPropsEmits(props, emit);

  onMounted(async () => {
    await nextTick();
    emit("ready", forwardRef.value!);
  });

  defineExpose({
    /** Collapses the panel. It needs `collapsible`. */
    collapse: () => forwardRef.value?.collapse(),
    /** Expands a collapsed panel to its previous size. */
    expand: () => forwardRef.value?.expand(),
    /** Sets the size of the panel, in `sizeUnit`. */
    resize: (size: number) => forwardRef.value?.resize(size),
    /** The current size of the panel. */
    getSize: () => forwardRef.value?.getSize(),
    /** Whether the panel is collapsed. */
    isCollapsed: computed(() => forwardRef.value?.isCollapsed),
    /** Whether the panel is expanded. */
    isExpanded: computed(() => forwardRef.value?.isExpanded),
  });

  defineSlots<{
    /** Content of the panel. */
    default?: (props: { isCollapsed: boolean; isExpanded: boolean }) => any;
  }>();
</script>
