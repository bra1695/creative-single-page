<template>
    <div class="grid grid-cols-1 md:grid-cols-[40%_60%] lg:grid-cols-2">
        <div class="flex items-center justify-between bg-white py-8 px-4 md:py-12 md:px-16">
            <img :src="logo" alt="Logo" class="h-12 w-auto ml-8" />
            <button @click="toggleMenu" class="md:hidden text-black">
                <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 6h16M4 12h16M4 18h16"></path>
                </svg>
            </button>
        </div>
        <div class="hidden md:flex items-center  p-4 bg-[#F94F4F] gap-6 md:gap-8 lg:gap-12 text-white font-medium text-md">
            <a href="/">Home</a>
            <a href="#about">Service</a>
            <a href="#projects">Projects</a>
            <a href="#scheduleCall" class="bg-black text-white py-3 px-4 font-semibold">Schedule a Call</a>
        </div>
    </div>
    
    <!-- Mobile fullscreen menu -->
    <div v-if="isMenuOpen" class="fixed inset-0 bg-[#F94F4F] z-50 flex flex-col items-center justify-center gap-8 text-white font-medium text-xl md:hidden">
        <button @click="toggleMenu" class="absolute top-8 right-4 text-white">
            <svg class="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12"></path>
            </svg>
        </button>
        <a href="/" @click="toggleMenu">Home</a>
        <a href="#about" @click="toggleMenu">Service</a>
        <a href="#projects" @click="toggleMenu">Projects</a>
        <a href="#scheduleCall" @click="toggleMenu" class="bg-black text-white py-3 px-4 font-semibold">Schedule a Call</a>
    </div>
</template>
<script setup>
import { ref } from 'vue';
import logo from '@/assets/desktop/logo.svg';

const isMenuOpen = ref(false);

const toggleMenu = () => {
    isMenuOpen.value = !isMenuOpen.value;
};
</script>