---
title: Slider Area
description: A two-dimensional slider for picking a point inside an area.
label: New
links:
  - title: Reka UI
    href: https://reka-ui.com/docs/components/slider-area
    icon: "simple-icons:rekaui"
  - title: API Reference
    href: https://reka-ui.com/docs/components/slider-area#api-reference
    icon: "icon-park-solid:api"
---

## Source code

Click :SourceCodeLink{component="SliderArea"} to see the source code for this component on GitHub. Feel free to copy it and adjust it for your own use.

## Installation

:prose-pm-x{command="ui-thing@latest add slider-area"}

## Usage

The value is a list of `[x, y]` pairs, one per thumb. Set the height with a class.

::prose-show-case

:DocsSliderArea

#code

<!-- automd:file src="../../app/components/content/Docs/SliderArea/DocsSliderArea.vue" code lang="vue" -->

```vue [DocsSliderArea.vue]
<template>
  <div class="mx-auto w-full max-w-xs space-y-3">
    <UiSliderArea v-model="value" />
    <p class="text-muted-foreground text-center text-sm tabular-nums">
      x: {{ value?.[0]?.[0] }}, y: {{ value?.[0]?.[1] }}
    </p>
  </div>
</template>

<script lang="ts" setup>
  const value = ref([[40, 60]]);
</script>
```

<!-- /automd -->

::

## Examples

### Multiple thumbs

::prose-show-case

:DocsSliderAreaMultiple

#code

<!-- automd:file src="../../app/components/content/Docs/SliderArea/DocsSliderAreaMultiple.vue" code lang="vue" -->

```vue [DocsSliderAreaMultiple.vue]
<template>
  <div class="mx-auto w-full max-w-xs">
    <UiSliderArea
      :default-value="[
        [20, 30],
        [75, 70],
      ]"
      :min-x-steps-between-thumbs="10"
      :min-y-steps-between-thumbs="10"
    />
  </div>
</template>
```

<!-- /automd -->

::

### Steps, ranges and inverted axes

::prose-show-case

:DocsSliderAreaSteps

#code

<!-- automd:file src="../../app/components/content/Docs/SliderArea/DocsSliderAreaSteps.vue" code lang="vue" -->

```vue [DocsSliderAreaSteps.vue]
<template>
  <div class="mx-auto w-full max-w-xs space-y-3">
    <UiSliderArea
      v-model="value"
      :min-x="-100"
      :max-x="100"
      :min-y="-100"
      :max-y="100"
      :step-x="25"
      :step-y="25"
      thumb-alignment="contain"
      inverted-y
    />
    <p class="text-muted-foreground text-center text-sm tabular-nums">
      Balance {{ value?.[0]?.[0] }}, fade {{ value?.[0]?.[1] }}
    </p>
  </div>
</template>

<script lang="ts" setup>
  const value = ref([[0, 0]]);
</script>
```

<!-- /automd -->

::

## Accessibility

Each thumb has `role="slider"`. Arrow keys move it on both axes, `Shift` with an arrow takes a bigger step, `Home` and `End` jump along X, and `PageUp` and `PageDown` move along Y.
