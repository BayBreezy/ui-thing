---
title: Carousel (Reka UI)
description: A carousel with native scrolling, indicators and autoplay, built on the Reka UI Carousel.
label: New
links:
  - title: Reka UI
    href: https://reka-ui.com/docs/components/carousel
    icon: "simple-icons:rekaui"
  - title: API Reference
    href: https://reka-ui.com/docs/components/carousel#api-reference
    icon: "icon-park-solid:api"
---

## Source code

Click :SourceCodeLink{component="RekaCarousel"} to see the source code for this component on GitHub. Feel free to copy it and adjust it for your own use.

## Which carousel should I use?

This is the **Reka UI** version. Reka UI marks its Carousel as **Alpha**, so its API can still change. The [Embla carousel](/components/carousel) is the other option, and the two can be installed side by side.

| | [Carousel](/components/carousel) | Carousel (Reka UI) |
| --- | --- | --- |
| Built on | Embla Carousel | Reka UI, with native CSS scroll snap |
| Tags | `UiCarousel*` | `UiRekaCarousel*` |
| Indicators and autoplay toggle | Build your own | Included |
| Extra packages | `embla-carousel`, `embla-carousel-vue` | None beyond `reka-ui` 2.12 or later |

## Installation

:prose-pm-x{command="ui-thing@latest add reka-carousel"}

## Usage

Pass `item-count` so the controls and indicators also render on the server, and give the carousel an `aria-label`.

::prose-show-case

:DocsRekaCarousel

#code

<!-- automd:file src="../../app/components/content/Docs/RekaCarousel/DocsRekaCarousel.vue" code lang="vue" -->

```vue [DocsRekaCarousel.vue]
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
```

<!-- /automd -->

::

## Examples

### Several slides per view

::prose-show-case

:DocsRekaCarouselMultiple

#code

<!-- automd:file src="../../app/components/content/Docs/RekaCarousel/DocsRekaCarouselMultiple.vue" code lang="vue" -->

```vue [DocsRekaCarouselMultiple.vue]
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
```

<!-- /automd -->

::

### Thumbnails

Put an image inside each `UiRekaCarouselIndicator` to use it as a thumbnail. The indicator group keeps them in step with the slides, and arrow keys move between them.

:::prose-show-case

::DocsRekaCarouselThumbnails

#code

<!-- automd:file src="../../app/components/content/Docs/RekaCarousel/DocsRekaCarouselThumbnails.vue" code lang="vue" -->

```vue [DocsRekaCarouselThumbnails.vue]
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
```

<!-- /automd -->

:::

### Lightbox

A photo grid that opens a carousel in a [dialog](/components/dialog), starting on the photo you picked. `v-model` on the carousel holds the slide number. This example also needs the `dialog` component. Reka measures the slides at their on-screen size, so turn off the dialog's zoom animation with `data-[state=open]:zoom-in-100`. Without that, the slides stop short of their position.

:::prose-show-case

::DocsRekaCarouselLightbox

#code

<!-- automd:file src="../../app/components/content/Docs/RekaCarousel/DocsRekaCarouselLightbox.vue" code lang="vue" -->

```vue [DocsRekaCarouselLightbox.vue]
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
```

<!-- /automd -->

:::

### Autoplay

Rotation pauses on hover, and stops when keyboard focus enters the carousel or the user prefers reduced motion. Put `UiRekaCarouselAutoplayToggle` first so keyboard users reach it before the slides.

::prose-show-case

:DocsRekaCarouselAutoplay

#code

<!-- automd:file src="../../app/components/content/Docs/RekaCarousel/DocsRekaCarouselAutoplay.vue" code lang="vue" -->

```vue [DocsRekaCarouselAutoplay.vue]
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
```

<!-- /automd -->

::

### Vertical

Give the viewport a height.

::prose-show-case

:DocsRekaCarouselVertical

#code

<!-- automd:file src="../../app/components/content/Docs/RekaCarousel/DocsRekaCarouselVertical.vue" code lang="vue" -->

```vue [DocsRekaCarouselVertical.vue]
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
```

<!-- /automd -->

::

### Translated labels

Set `translations` on `ConfigProvider` to translate the built-in labels of this and every other Reka UI component under it.

::prose-show-case

:DocsRekaCarouselTranslated

#code

<!-- automd:file src="../../app/components/content/Docs/RekaCarousel/DocsRekaCarouselTranslated.vue" code lang="vue" -->

```vue [DocsRekaCarouselTranslated.vue]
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
```

<!-- /automd -->

::
