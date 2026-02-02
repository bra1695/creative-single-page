<template>
  <section class="flex flex-col lg:flex-row w-full min-h-screen relative" ref="targetRef" :class="{ 'fade-in visible': isVisible, 'fade-in': !isVisible }">
    <!-- MOBILE IMAGE TOP -->
    <div class="lg:hidden w-full h-[60vh] relative">
      <img
        :src="projects[currentIndex].image.value"
        alt="slide image"
        class="w-full h-full object-cover"
      />
      <!-- Title and description overlay on mobile -->
      <div class="absolute bottom-4 left-4 right-4  text-white p-4">
        <h2 class="text-xl font-bold mb-1">{{ projects[currentIndex].title }}</h2>
        <p class="text-gray-300 text-sm">{{ projects[currentIndex].description }}</p>
      </div>
    </div>

    <!-- MOBILE BLACK CONTENT BOTTOM -->
    <div class="lg:hidden bg-[#1B1D23] text-white p-8">
      <h1 class="text-3xl font-bold leading-tight mb-6">
        {{ projects[currentIndex].mainTitle }}
      </h1>
      <!-- Navigation arrows -->
      <div class="flex gap-1">
        <button @click="prevSlide" class=" p-4  transition">
          <img :src="iconArrowPrevious" alt="prev" />
        </button>
        <button @click="nextSlide" class=" p-4  transition">
          <img :src="iconArrowNext" alt="next" />
        </button>
      </div>
    </div>

    <!-- DESKTOP LEFT CONTENT -->
    <div class="hidden lg:block absolute bg-[#1B1D23] h-[30rem] w-[47rem] z-20 top-0 left-0 text-white">
      <div class="flex flex-col justify-center h-full px-20 py-16">
        <h1 class="text-6xl font-bold leading-tight mb-6">
          {{ projects[currentIndex].mainTitle }}
        </h1>
        <!-- Arrows below title -->
        <div class="flex mb-10 gap-4">
          <button @click="prevSlide">
            <img :src="iconArrowPrevious" alt="prev" />
          </button>
          <button @click="nextSlide">
            <img :src="iconArrowNext" alt="next" />
          </button>
        </div>
      </div>
    </div>

    <!-- Wavy Pattern in middle -->
    <img
      :src="patternWhite"
      alt="pattern"
      class="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 z-50 hidden lg:block"
    />

    <!-- DESKTOP RIGHT IMAGE -->
    <div class="hidden lg:block absolute right-0 top-0 w-[60%] h-screen">
      <img
        :src="projects[currentIndex].image.value"
        alt="slide image"
        class="w-full h-full object-cover"
      />
      <!-- Title and description at bottom of image -->
      <div class="absolute bottom-8 right-8 text-white p-8 max-w-sm">
        <h2 class="text-2xl font-bold mb-2">{{ projects[currentIndex].title }}</h2>
        <p class="text-gray-300">{{ projects[currentIndex].description }}</p>
      </div>
    </div>
  </section>
</template>

<script setup>
import { useIntersectionObserver } from '@/composables/useIntersectionObserver';
import { computed, ref, onMounted, onUnmounted } from 'vue';

const { isVisible, targetRef } = useIntersectionObserver();

import imageSlide1 from '@/assets/desktop/image-slide-1.jpg';
import imageSlide2 from '@/assets/desktop/image-slide-2.jpg';
import imageSlide3 from '@/assets/desktop/image-slide-3.jpg';

import imageSlide1Tablet from '@/assets/tablet/image-slide-1.jpg';
import imageSlide2Tablet from '@/assets/tablet/image-slide-2.jpg';
import imageSlide3Tablet from '@/assets/tablet/image-slide-3.jpg';

import imageSlide1Mobile from '@/assets/mobile/image-slide-1.jpg';
import imageSlide2Mobile from '@/assets/mobile/image-slide-2.jpg';
import imageSlide3Mobile from '@/assets/mobile/image-slide-3.jpg';

import iconArrowNext from '@/assets/desktop/icon-arrow-next.svg';
import iconArrowPrevious from '@/assets/desktop/icon-arrow-previous.svg';
import patternWhite from '@/assets/desktop/bg-pattern-wavy-white.svg';

/* responsive width */
const width = ref(window.innerWidth);
const onResize = () => (width.value = window.innerWidth);

onMounted(() => window.addEventListener('resize', onResize));
onUnmounted(() => window.removeEventListener('resize', onResize));

const getImage = (desktop, tablet, mobile) =>
  computed(() => {
    if (width.value < 768) return mobile;
    if (width.value < 1024) return tablet;
    return desktop;
  });

const projects = [
  {
    image: getImage(imageSlide1, imageSlide1Tablet, imageSlide1Mobile),
    title: 'Brand naming & guidelines',
    description: '2019 Project',
    mainTitle: "Brand naming & guidelines"
  },
  {
    image: getImage(imageSlide2, imageSlide2Tablet, imageSlide2Mobile),
    title: 'New Majestic Hotel',
    description: '2020 Project',
    mainTitle: "Brand identity & merchandise"

  },
  {
    image: getImage(imageSlide3, imageSlide3Tablet, imageSlide3Mobile),
    title: 'Modern Architecture',
    description: '2018 Project',
    mainTitle: "Brand identity & web design"

  },
];

const currentIndex = ref(0);

const nextSlide = () => {
  currentIndex.value = (currentIndex.value + 1) % projects.length;
};

const prevSlide = () => {
  currentIndex.value =
    (currentIndex.value - 1 + projects.length) % projects.length;
};
</script>
