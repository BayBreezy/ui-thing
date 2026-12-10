<template>
  <div class="mx-auto w-full max-w-xs px-12">
    <UiRekaCarousel v-slot="{ snapCount }" :item-count="5" aria-label="Numbers">
      <UiRekaCarouselViewport>
        <UiRekaCarouselContent>
          <UiRekaCarouselItem v-for="n in 5" :key="n">
            <UiCard class="flex aspect-square items-center justify-center">
              <span class="text-4xl font-semibold">{{ n }}</span>
            </UiCard>
          </UiRekaCarouselItem>
        </UiRekaCarouselContent>
      </UiRekaCarouselViewport>
      <UiRekaCarouselPrevious />
      <UiRekaCarouselNext />
      <UiRekaCarouselIndicatorGroup class="mt-3">
        <UiRekaCarouselIndicator v-for="(_, index) in snapCount" :key="index" :index="index" />
      </UiRekaCarouselIndicatorGroup>
    </UiRekaCarousel>
  </div>
</template>
