<template>
  <EditableRoot :ref="forwardRef" v-slot="slotProps" v-bind="forwarded">
    <slot v-bind="slotProps" />
  </EditableRoot>
</template>

<script lang="ts">
  import { EditableRoot, useForwardExpose, useForwardPropsEmits } from "reka-ui";
  import type { EditableRootEmits, EditableRootProps } from "reka-ui";

  /**
   * Text that turns into an input. Compose `UiEditableArea` (preview and input) with
   * `UiEditableEdit`, `UiEditableSubmit` and `UiEditableCancel`.
   */
  export default {};
</script>

<script lang="ts" setup>
  const { currentRef, forwardRef } = useForwardExpose();
  const props = defineProps<EditableRootProps>();
  const emit = defineEmits<
    EditableRootEmits & {
      /** Fired on mount with the component ref. */
      ready: [v?: any];
    }
  >();
  const forwarded = useForwardPropsEmits(props, emit);

  onMounted(() => {
    // Emit the ready event with the current ref value
    emit("ready", currentRef);
  });

  defineSlots<{
    /** The area and the buttons. */
    default?: (props: {
      isEditing: boolean;
      modelValue: string | null | undefined;
      isEmpty: boolean;
      submit: () => void;
      cancel: () => void;
      edit: () => void;
    }) => any;
  }>();
</script>
