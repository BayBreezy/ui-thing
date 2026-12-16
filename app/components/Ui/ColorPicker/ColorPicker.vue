<template>
  <UiColorPickerRoot
    v-bind="props"
    @update:model-value="(v) => emit('update:modelValue', v)"
    @update:format="(f) => emit('update:format', f)"
  >
    <slot name="top" />

    <div class="flex gap-3">
      <slot name="sv">
        <UiColorPickerSV />
      </slot>

      <slot name="hue">
        <UiColorPickerHue />
      </slot>
    </div>

    <slot name="alpha">
      <UiColorPickerAlpha v-if="props.showAlpha" class="mt-3" />
    </slot>

    <slot name="controls">
      <UiColorPickerControls />
    </slot>

    <slot name="presets">
      <UiColorPickerPresets />
    </slot>

    <slot />
  </UiColorPickerRoot>
</template>

<script lang="ts">
  import type { HTMLAttributes } from "vue";

  /**
   * Color picker with all controls: `<UiColorPicker v-model="color" show-alpha />`. Use
   * `UiColorPickerRoot` to arrange the controls yourself.
   */
  export default {};
</script>

<script lang="ts" setup>
  const props = withDefaults(
    defineProps<{
      /**
       * Selected color as a string, bound with `v-model`.
       *
       * @default "#ff5733"
       */
      modelValue?: string;
      /**
       * Format of the emitted value and of the text input.
       *
       * @default "hex"
       */
      format?: ColorFormat;
      /** Whether to show the opacity slider. Hex values then include the alpha. */
      showAlpha?: boolean;
      /**
       * Whether to show the format select.
       *
       * @default true
       */
      showFormatToggle?: boolean;
      /**
       * Whether to show the text input.
       *
       * @default true
       */
      showInput?: boolean;
      /** Whether to show the `presets` swatches. */
      showPresets?: boolean;
      /** Colors offered as swatches. Needs `showPresets`. */
      presets?: string[];
      /** Extra classes for the root element, merged with the built-in styles. */
      class?: HTMLAttributes["class"];
    }>(),
    {
      modelValue: "#ff5733",
      format: "hex",
      showAlpha: false,
      showFormatToggle: true,
      showInput: true,
      showPresets: false,
      presets: () => [],
    }
  );

  const emit = defineEmits<{
    /** Fired when the color changes. */
    "update:modelValue": [value: string];
    /** Fired when another format is selected. */
    "update:format": [format: ColorFormat];
  }>();

  defineSlots<{
    /** Content above the controls. */
    top?: () => any;
    /** Replaces the saturation and brightness area. */
    sv?: () => any;
    /** Replaces the hue slider. */
    hue?: () => any;
    /** Replaces the opacity slider. */
    alpha?: () => any;
    /** Replaces the format select and input. */
    controls?: () => any;
    /** Replaces the preset swatches. */
    presets?: () => any;
    /** Content below the controls. */
    default?: () => any;
  }>();
</script>
