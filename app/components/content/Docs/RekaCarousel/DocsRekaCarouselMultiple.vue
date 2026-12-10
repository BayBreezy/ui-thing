<template>
  <div class="mx-auto w-full max-w-lg px-12">
    <UiRekaCarousel align="start" slides-to-scroll="auto" :item-count="8" aria-label="Numbers">
      <UiRekaCarouselViewport>
        <UiRekaCarouselContent>
          <UiRekaCarouselItem v-for="n in 8" :key="n" class="basis-1/2 sm:basis-1/3">
            <UiCard class="flex aspect-square items-center justify-center">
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
