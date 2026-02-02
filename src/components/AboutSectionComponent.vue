<template>
    <div class="grid grid-cols-1 md:grid-cols-2" data-aos="fade-up">
        <div data-aos="fade-right">
            <img :src="currentStrategicImage" alt="Strategic Image" class="w-full h-[40rem] object-cover" />
        </div>
        <div class="bg-[#191921] flex flex-col gap-8 p-8 md:p-16 lg:p-32 text-white justify-center" data-aos="fade-left">
           <h2 class="text-4xl md:text-5xl lg:text-6xl font-bold leading-tight"><span class="text-[#f94f4f]">Design </span> <span class="text-white">is <br/> strategic</span></h2>
            <p class="text-lg md:text-xl ">“A well-crafted design strategy consistently produces desired outcomes and brand awareness. We are firm believers that success lies in creative collaboration with our clients.”</p>
            <a id="scheduleCall" class="underline text-[#f94f4f] hover:cursor-pointer">Schedule a Call</a>
        </div>
    </div>
    <div class="flex flex-col md:flex-row w-full relative" data-aos="fade-up" data-aos-delay="200">
        <div class="hidden md:block w-full md:w-2/5 p-8 md:ml-10">
            <div class="text-4xl md:absolute w-full md:w-96 md:text-5xl font-bold md:top-1/4 md:left-5 lg:top-1/4 lg:left-1/4">
                Our approach for creating a winning brand
            </div>
        </div>
        <div class="bg-[#f94f4f] w-full md:w-3/5 md:-mt-20 flex flex-col gap-8 p-8 md:p-16 lg:p-40 text-white justify-center">
            <p class="text-4xl font-bold block md:hidden">
                                Our approach for creating a winning brand

            </p>     
            <!-- Item 01 -->
  <div class="flex gap-6">
    
    <div>
      <h3 class="font-bold text-lg mb-2 relative"><span class="text-7xl font-extrabold text-white/30">01</span><span class="top-7 left-10 text-2xl absolute">Brand Strategy</span></h3>
      <p class="text-white/80 leading-relaxed w-full md:w-96">
        Brand strategy is critical for long-term success.
        Outshining competitors and capturing the target
        audience are key.
      </p>
    </div>
  </div>

  <!-- Item 02 -->
  <div class="flex gap-6">
    
    <div>
            <h3 class="font-bold text-lg mb-2 relative"><span class="text-7xl font-extrabold text-white/30">02</span><span class="top-7 left-10 text-2xl absolute">Brand Design</span></h3>

      <p class="text-white/80 leading-relaxed w-full md:w-96">
        Keeping the brand design unique and meaningful helps
        in communicating the brand’s timeless value
        effectively.
      </p>
    </div>
  </div>

  <!-- Item 03 -->
  <div class="flex gap-6">
    
    <div>
    <h3 class="font-bold text-lg mb-2 relative"><span class="text-7xl font-extrabold text-white/30">03</span><span class="top-7 left-10 text-2xl absolute">Web Design</span></h3>
      <p class="text-white/80 leading-relaxed w-full md:w-96">
        A beautifully crafted website is the best tool for
        brand awareness, and ultimately results in increased
        revenues.
      </p>
    </div>
  </div>
        </div>

    </div>
</template>

<script setup>
import imageStrategic from '@/assets/desktop/image-strategic.jpg';
import imageStrategicMobile from '@/assets/mobile/image-strategic.jpg';
import imageStrategicTablet from '@/assets/tablet/image-strategic.jpg';
import { computed } from 'vue';

const currentStrategicImage = computed(() => {
    if (window.innerWidth < 768) return imageStrategicMobile;
    if (window.innerWidth < 1024) return imageStrategicTablet;
    return imageStrategic;
});
</script>