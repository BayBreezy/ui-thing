<template>
  <Primitive
    data-slot="card"
    :as="as"
    :as-child="asChild"
    :class="styles({ class: normalizeClass(props.class) || undefined })"
  >
    <slot>
      <slot name="header">
        <UiCardHeader>
          <slot name="title">
            <UiCardTitle v-if="title || $slots.title" :title="title" />
          </slot>
          <slot name="action" />
          <slot name="description">
            <UiCardDescription
              v-if="description || $slots.description"
              :description="description"
            />
          </slot>
        </UiCardHeader>
      </slot>
      <slot v-if="content || $slots.content" name="content">
        <UiCardContent>
          <div v-html="content" />
        </UiCardContent>
      </slot>
      <slot name="footer" />
    </slot>
  </Primitive>
</template>

<script lang="ts">
  import { Primitive } from "reka-ui";
  import type { PrimitiveProps } from "reka-ui";
  import { normalizeClass } from "vue";
  import type { HTMLAttributes } from "vue";

  /**
   * Panel with header, content and footer. Compose `UiCardHeader`, `UiCardContent` and
   * `UiCardFooter` in the default slot, or pass `title`, `description` and `content`. `content` is
   * rendered as HTML: never pass user input. It has `py-6 gap-6` built in.
   */
  export default {};
</script>

<script lang="ts" setup>
  const props = withDefaults(
    defineProps<
      PrimitiveProps & {
        /** Title that should be displayed. Passed to the `CardTitle` component. */
        title?: string;
        /** Description that should be displayed. Passed to the `CardDescription` component. */
        description?: string;
        /** Content that should be displayed. Passed to the `CardContent` component. */
        content?: string;
        /** Custom class(es) to add to the element. */
        class?: HTMLAttributes["class"];
      }
    >(),
    { as: "div" }
  );

  const styles = tv({
    base: "bg-card text-card-foreground flex flex-col gap-6 rounded-xl border py-6 shadow-sm",
  });

  defineSlots<{
    /** Replaces everything. The usual way to compose a card. */
    default?: () => any;
    /** Replaces the header. Without the default slot. */
    header?: () => any;
    /** Replaces the title in the built-in header. */
    title?: () => any;
    /** Control at the top right of the built-in header. */
    action?: () => any;
    /** Replaces the description in the built-in header. */
    description?: () => any;
    /** Replaces the content area. */
    content?: () => any;
    /** Footer under the content. */
    footer?: () => any;
  }>();
</script>
