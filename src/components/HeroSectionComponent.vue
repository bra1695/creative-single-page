<template>
    <div class="md:h-[80vh]">
        <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-[40%_60%] h-full">
            <div class="relative z-10 order-2 md:order-1 animate-slide-in-left">
                <div class="flex flex-col justify-start h-full md:-mr-40 p-8 md:p-16 lg:p-24 gap-6">
                    <h1 class="text-4xl md:text-5xl lg:text-6xl font-bold leading-tight animate-fade-in-up" style="animation-delay: 0.2s;">
                        Branding &
website design agency
                    </h1>
                    <p class="text-lg md:text-xl text-gray-600 animate-fade-in-up" style="animation-delay: 0.4s;">We specialize in visual storytelling by creating cohesive brand and website design solutions for small businesses, giving lasting impressions to audiences in a digital world.</p>
                    <a href="#about" class="bg-[#F94F4F] text-white py-3 px-6 w-max font-semibold hover:bg-[#F94F4F]/80 transition duration-300 ease-in-out hover:scale-105">Learn More</a>
                </div>
            </div>
            <div class="order-1 md:order-2 animate-slide-in-right">
                <img :src="currentHeroImage" alt="Hero Image" class="w-full object-cover" />
            </div>
        </div>
    </div>
</template>
<script setup>
import { computed } from 'vue';
import heroImage from '@/assets/desktop/image-hero.jpg';
import heroImageMobile from '@/assets/mobile/image-hero.jpg';
import heroImageTablet from '@/assets/tablet/image-hero.jpg';

const currentHeroImage = computed(() => {
    if (window.innerWidth < 768) return heroImageMobile;
    if (window.innerWidth < 1024) return heroImageTablet;
    return heroImage;
});
</script>