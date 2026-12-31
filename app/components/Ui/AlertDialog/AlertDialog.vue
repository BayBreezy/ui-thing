<template>
  <AlertDialogRoot v-slot="slotProps" data-slot="alert-dialog" v-bind="forwarded">
    <slot v-bind="slotProps">
      <slot name="trigger">
        <UiAlertDialogTrigger v-if="triggerText" as-child>
          <UiButton variant="outline">{{ triggerText }}</UiButton>
        </UiAlertDialogTrigger>
      </slot>
      <slot name="content">
        <UiAlertDialogContent>
          <slot name="header">
            <UiAlertDialogHeader>
              <slot name="title">
                <UiAlertDialogTitle v-if="title" :title="title" />
              </slot>
              <slot name="description">
                <UiAlertDialogDescription v-if="description" :description="description" />
              </slot>
            </UiAlertDialogHeader>
          </slot>
          <slot name="footer">
            <UiAlertDialogFooter>
              <slot name="cancel">
                <UiAlertDialogCancel />
              </slot>
              <slot name="action">
                <UiAlertDialogAction />
              </slot>
            </UiAlertDialogFooter>
          </slot>
        </UiAlertDialogContent>
      </slot>
    </slot>
  </AlertDialogRoot>
</template>

<script lang="ts">
  import { AlertDialogRoot, useForwardPropsEmits } from "reka-ui";
  import type { AlertDialogEmits, AlertDialogProps } from "reka-ui";

  /**
   * Modal that asks the user to confirm an action. Use `UiDialog` for other content. Shortcut:
   * `<UiAlertDialog trigger-text="Delete" title="Delete project?" description="This cannot be
   * undone." />`. Handle the confirm with the `action` slot. The default slot replaces everything,
   * including the trigger.
   */
  export default {};
</script>

<script lang="ts" setup>
  const props = defineProps<
    AlertDialogProps & {
      /** Text to display in the trigger button. */
      triggerText?: string;
      /** Text to be passed to the `AlertDialogTitle` */
      title?: string;
      /** Text to be passed to the `AlertDialogDescription` */
      description?: string;
    }
  >();

  const emits = defineEmits<AlertDialogEmits>();

  const forwarded = useForwardPropsEmits(
    reactiveOmit(props, "description", "title", "triggerText"),
    emits
  );

  defineSlots<{
    /**
     * Replaces the trigger and content. Compose `UiAlertDialogTrigger` and `UiAlertDialogContent`
     * here.
     */
    default?: (props: { open: boolean; close: () => void }) => any;
    /** Replaces the trigger button made from `triggerText`. */
    trigger?: () => any;
    /** Replaces the whole dialog panel. */
    content?: () => any;
    /** Replaces the header (title and description). */
    header?: () => any;
    /** Replaces the title. */
    title?: () => any;
    /** Replaces the description. */
    description?: () => any;
    /** Replaces the footer with the cancel and action buttons. */
    footer?: () => any;
    /** Replaces the cancel button. */
    cancel?: () => any;
    /**
     * Replaces the confirm button, for example `<UiAlertDialogAction text="Delete"
     * variant="destructive" @click="remove" />`.
     */
    action?: () => any;
  }>();
</script>
