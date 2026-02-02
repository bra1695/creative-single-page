<template>
  <div v-if="isLoading" class="fixed inset-0 bg-white z-50 flex items-center justify-center">
    <div class="animate-pulse">
      <img :src="logo" alt="Logo" class="h-16 w-auto" />
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue';
import logo from '@/assets/desktop/logo.svg';

const isLoading = ref(true);

onMounted(() => {
  setTimeout(() => {
    isLoading.value = false;
  }, 2000);
});
</script>