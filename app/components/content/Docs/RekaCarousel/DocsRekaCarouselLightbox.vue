<template>
  <UiDialog>
    <ul class="mx-auto grid w-full max-w-md grid-cols-3 gap-2">
      <li v-for="(photo, index) in photos" :key="photo.id">
        <!-- Every photo is a trigger, so focus returns to it when the lightbox closes -->
        <UiDialogTrigger as-child>
          <button
            type="button"
            :aria-label="`View photo: ${photo.alt}`"
            class="focus-visible:ring-ring/50 block w-full cursor-zoom-in overflow-hidden rounded-lg outline-none focus-visible:ring-[3px]"
            @click="current = index"
          >
            <img
              :src="url(photo.id, 300)"
              alt=""
              class="aspect-square w-full object-cover transition duration-300 motion-safe:hover:scale-105"
            />
          </button>
        </UiDialogTrigger>
      </li>
    </ul>

    <!-- No zoom on open: Reka measures the slides on screen, so a scaled dialog misplaces them -->
    <UiDialogContent class="data-[state=open]:zoom-in-100 gap-3 p-4 sm:max-w-3xl">
      <UiDialogHeader>
        <UiDialogTitle>Photo {{ current + 1 }} of {{ photos.length }}</UiDialogTitle>
        <UiDialogDescription>{{ photos[current]?.alt }}</UiDialogDescription>
      </UiDialogHeader>

      <UiRekaCarousel
        v-model="current"
        :item-count="photos.length"
        class="min-w-0"
        aria-label="Photos"
      >
        <UiRekaCarouselViewport class="rounded-lg">
          <UiRekaCarouselContent>
            <UiRekaCarouselItem v-for="photo in photos" :key="photo.id">
              <img
                :src="url(photo.id, 1600)"
                :alt="photo.alt"
                class="aspect-3/2 w-full rounded-lg object-cover"
              />
            </UiRekaCarouselItem>
          </UiRekaCarouselContent>
        </UiRekaCarouselViewport>
        <UiRekaCarouselPrevious variant="secondary" class="data-[orientation=horizontal]:left-2" />
        <UiRekaCarouselNext variant="secondary" class="data-[orientation=horizontal]:right-2" />
      </UiRekaCarousel>
    </UiDialogContent>
  </UiDialog>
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

  const current = ref(0);

  const url = (id: string, width: number) =>
    `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=${width}&q=80`;
</script>
