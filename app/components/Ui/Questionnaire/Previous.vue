<template>
  <Primitive
    data-slot="questionnaire-previous"
    type="button"
    :aria-hidden="!visible || undefined"
    :aria-disabled="props.disabled || undefined"
    :as
    :as-child
    :data-disabled="props.disabled ? '' : undefined"
    :data-hidden="visible ? undefined : ''"
    :data-size="props.size"
    :data-status="root.activeItemStatus.value ?? undefined"
    :data-variant="props.variant"
    :data-visible="visible ? '' : undefined"
    :disabled="props.disabled"
    :hidden="!visible"
    :inert="!visible"
    :tabindex="visible ? undefined : -1"
    :class="
      buttonStyles({
        size,
        variant,
        class: normalizeClass([
          'col-start-1 row-start-1 min-h-11 justify-self-start sm:min-h-0',
          props.class,
        ]),
      })
    "
    @click="handleClick"
  >
    <slot>Previous</slot>
  </Primitive>
</template>

<script lang="ts">
  import { Primitive } from "reka-ui";
  import type { PrimitiveProps } from "reka-ui";
  import { normalizeClass } from "vue";
  import type { HTMLAttributes } from "vue";

  import { buttonStyles } from "~/components/Ui/Button.vue";
  import { injectQuestionnaireRootContext } from "~/utils/questionnaire";

  export type QuestionnairePreviousProps = PrimitiveProps & {
    /** Additional classes to apply to the button. */
    class?: HTMLAttributes["class"];
    /**
     * Disables the button.
     *
     * @default false
     */
    disabled?: boolean;
    /**
     * Size of the button.
     *
     * @default "default"
     */
    size?: VariantProps<typeof buttonStyles>["size"];
    /**
     * Visual style of the button.
     *
     * @default "outline"
     */
    variant?: VariantProps<typeof buttonStyles>["variant"];
  };
</script>

<script setup lang="ts">
  const props = withDefaults(defineProps<QuestionnairePreviousProps>(), {
    as: "button",
    disabled: false,
    size: "default",
    variant: "outline",
  });

  const emits = defineEmits<{
    /** Fired on click. Call `event.preventDefault()` to stay on the current question. */
    click: [event: MouseEvent];
  }>();

  const root = injectQuestionnaireRootContext();

  const visible = computed(() => root.total.value > 1 && !root.first.value);

  function handleClick(event: MouseEvent) {
    emits("click", event);

    // `disabled` does not block clicks once `as` or `as-child` renders something
    // other than a button.
    if (props.disabled) {
      event.preventDefault();
      return;
    }

    if (!event.defaultPrevented) {
      root.goPrevious();
    }
  }

  defineSlots<{
    /** Button label. */
    default?: () => any;
  }>();
</script>
