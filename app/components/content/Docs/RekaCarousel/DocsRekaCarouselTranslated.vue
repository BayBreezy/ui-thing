<template>
  <div class="mx-auto w-full max-w-xs px-12">
    <ConfigProvider :translations="french">
      <UiRekaCarousel :item-count="3" aria-label="Diapositives">
        <UiRekaCarouselViewport>
          <UiRekaCarouselContent>
            <UiRekaCarouselItem v-for="n in 3" :key="n">
              <UiCard class="flex aspect-video items-center justify-center">
                <span class="text-3xl font-semibold">{{ n }}</span>
              </UiCard>
            </UiRekaCarouselItem>
          </UiRekaCarouselContent>
        </UiRekaCarouselViewport>
        <UiRekaCarouselPrevious />
        <UiRekaCarouselNext />
      </UiRekaCarousel>
    </ConfigProvider>
  </div>
</template>

<script lang="ts" setup>
  import { ConfigProvider } from "reka-ui";

  const french = {
    carouselRoleDescription: "carrousel",
    carouselSlideRoleDescription: "diapositive",
    carouselSlideLabel: "{index} sur {total}",
    carouselPrev: "Diapositive précédente",
    carouselNext: "Diapositive suivante",
  };
</script>
