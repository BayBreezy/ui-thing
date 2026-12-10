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
