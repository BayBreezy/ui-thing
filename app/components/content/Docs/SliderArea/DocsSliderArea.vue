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
