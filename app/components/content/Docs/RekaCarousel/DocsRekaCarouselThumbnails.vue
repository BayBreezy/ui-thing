<template>
  <div class="mx-auto w-full max-w-md">
    <UiRekaCarousel :item-count="photos.length" aria-label="Photos">
      <div class="relative">
        <UiRekaCarouselViewport class="rounded-xl">
          <UiRekaCarouselContent>
            <UiRekaCarouselItem v-for="photo in photos" :key="photo.id">
              <img
                :src="url(photo.id, 900)"
                :alt="photo.alt"
                class="aspect-3/2 w-full rounded-xl object-cover"
              />
            </UiRekaCarouselItem>
          </UiRekaCarouselContent>
        </UiRekaCarouselViewport>
        <UiRekaCarouselPrevious variant="secondary" class="data-[orientation=horizontal]:left-2" />
        <UiRekaCarouselNext variant="secondary" class="data-[orientation=horizontal]:right-2" />
      </div>

      <!-- Each thumbnail is an indicator, so arrow keys move between them -->
      <UiRekaCarouselIndicatorGroup class="mt-3 grid grid-cols-6 justify-items-stretch gap-2">
        <UiRekaCarouselIndicator
          v-for="(photo, index) in photos"
          :key="photo.id"
          :index="index"
          class="data-active:ring-primary ring-offset-background block size-auto overflow-hidden rounded-md opacity-60 transition before:hidden hover:opacity-100 data-active:opacity-100 data-active:ring-2 data-active:ring-offset-2"
        >
          <img :src="url(photo.id, 160)" alt="" class="aspect-square w-full object-cover" />
        </UiRekaCarouselIndicator>
      </UiRekaCarouselIndicatorGroup>
    </UiRekaCarousel>
  </div>
</template>

<script lang="ts" setup>
  const photos = [
    { id: "1510414842594-a61c69b5ae57", alt: "Turquoise cove below a wooded, rocky coast" },
    { id: "1474779751981-5d6bb8cb0a35", alt: "Snow-capped mountains above autumn trees" },
    { id: "1515865404355-ddb5b0910878", alt: "White snowdrop flowers among green leaves" },
    { id: "1517976547714-720226b864c1", alt: "Two rocket boosters landing side by side" },
    { id: "1494337480532-3725c85fd2ab", alt: "Angular stone facade of a tall building" },
    { id: "1548516173-3cabfa4607e9", alt: "Curved walkway at the top of a flight of steps" },
  ];

  const url = (id: string, width: number) =>
    `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=${width}&q=80`;
</script>
