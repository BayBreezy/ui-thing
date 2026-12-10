<template>
  <div class="mx-auto w-full max-w-xs">
    <UiRekaCarousel
      v-slot="{ snapCount }"
      loop
      :autoplay="{ delay: 3000 }"
      :item-count="4"
      aria-label="Highlights"
    >
      <!-- First, so keyboard users can stop the rotation before reaching the slides -->
      <div class="mb-3 flex justify-end">
        <UiRekaCarouselAutoplayToggle />
      </div>
      <UiRekaCarouselViewport>
        <UiRekaCarouselContent>
          <UiRekaCarouselItem v-for="n in 4" :key="n">
            <UiCard class="flex aspect-video items-center justify-center">
              <span class="text-3xl font-semibold">{{ n }}</span>
            </UiCard>
          </UiRekaCarouselItem>
        </UiRekaCarouselContent>
      </UiRekaCarouselViewport>
      <UiRekaCarouselIndicatorGroup class="mt-3">
        <UiRekaCarouselIndicator v-for="(_, index) in snapCount" :key="index" :index="index" />
      </UiRekaCarouselIndicatorGroup>
    </UiRekaCarousel>
  </div>
</template>
