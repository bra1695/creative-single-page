<template>
    <div class="relative" ref="targetRef" :class="{ 'fade-in visible': isVisible, 'fade-in': !isVisible }">
       <div class="py-8 px-4 md:py-12 md:px-24 flex flex-col md:flex-row md:justify-between gap-6">
         <div class="text-3xl md:text-4xl lg:text-6xl font-bold w-full md:w-[40rem] leading-tight">
                Let's build something great together.
         </div>
         <div class="flex justify-center md:justify-start items-center">
         <a href="#scheduleCall" class="bg-[#F94F4F] text-white h-14 py-3 px-6 w-max font-semibold hover:bg-[#F94F4F]/80 transition duration-300 hover:scale-105">
            Schedule a Call
         </a>
         </div>
       </div>
       <img :src="patterwavered" alt="pattern" class="absolute top-1/2 -left-3 transform -translate-x-1/2 -translate-y-1/2 z-50 hidden lg:block" />
    </div>
</template>
<script setup>
import { useIntersectionObserver } from '@/composables/useIntersectionObserver';
import patterwavered from '@/assets/desktop/bg-pattern-wave-red.svg';

const { isVisible, targetRef } = useIntersectionObserver();
</script>