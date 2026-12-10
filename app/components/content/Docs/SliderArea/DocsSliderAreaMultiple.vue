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
