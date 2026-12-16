<template>
  <SplitterResizeHandle
    v-bind="forwarded"
    :class="styles({ class: normalizeClass(props.class) || undefined })"
  >
    <slot>
      <div
        v-if="withHandle"
        class="bg-border z-10 flex h-4 w-3 items-center justify-center rounded-sm border"
      >
        <Icon :name="icon" class="h-2.5 w-2.5" />
      </div>
    </slot>
  </SplitterResizeHandle>
</template>

<script lang="ts" setup>
  import { SplitterResizeHandle, useForwardPropsEmits } from "reka-ui";
  import type { SplitterResizeHandleEmits, SplitterResizeHandleProps } from "reka-ui";
  import { normalizeClass } from "vue";
  import type { HTMLAttributes } from "vue";

  const props = withDefaults(
    defineProps<
      SplitterResizeHandleProps & {
        /** Direction of the surrounding splitter. */
        direction?: "horizontal" | "vertical";
        /** Custom class(es) to add to parent element. */
        class?: HTMLAttributes["class"];
        /** Whether to show a grip. */
        withHandle?: boolean;
        /** Icon of the grip. */
        icon?: string;
      }
    >(),
    {
      direction: "horizontal",
      icon: "lucide:grip-vertical",
    }
  );

  const emit = defineEmits<SplitterResizeHandleEmits>();

  const forwarded = useForwardPropsEmits(reactiveOmit(props, "class", "withHandle", "icon"), emit);

  const styles = tv({
    base: "bg-border focus-visible:ring-ring relative flex w-px items-center justify-center after:absolute after:inset-y-0 after:left-1/2 after:w-1 after:-translate-x-1/2 focus-visible:ring-1 focus-visible:ring-offset-1 focus-visible:outline-none data-[orientation=vertical]:h-px data-[orientation=vertical]:w-full data-[orientation=vertical]:after:left-0 data-[orientation=vertical]:after:h-1 data-[orientation=vertical]:after:w-full data-[orientation=vertical]:after:translate-x-0 data-[orientation=vertical]:after:-translate-y-1/2 [&[data-orientation=vertical]>div]:rotate-90",
  });

  defineSlots<{
    /** Replaces the grip. */
    default?: () => any;
  }>();
</script>
