<template>
  <div class="mx-auto w-full max-w-xs py-12">
    <UiRekaCarousel orientation="vertical" :item-count="5" aria-label="Numbers">
      <UiRekaCarouselViewport class="h-48">
        <UiRekaCarouselContent>
          <UiRekaCarouselItem v-for="n in 5" :key="n">
            <UiCard class="flex h-full items-center justify-center py-0">
              <span class="text-3xl font-semibold">{{ n }}</span>
            </UiCard>
          </UiRekaCarouselItem>
        </UiRekaCarouselContent>
      </UiRekaCarouselViewport>
      <UiRekaCarouselPrevious />
      <UiRekaCarouselNext />
    </UiRekaCarousel>
  </div>
</template>
