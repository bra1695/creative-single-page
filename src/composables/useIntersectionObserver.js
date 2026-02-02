import { ref, onMounted, onUnmounted, nextTick } from 'vue';

export function useIntersectionObserver() {
  const isVisible = ref(false);
  const targetRef = ref(null);

  let observer = null;

  onMounted(async () => {
    await nextTick();
    
    if (targetRef.value) {
      observer = new IntersectionObserver(
        ([entry]) => {
          if (entry.isIntersecting) {
            isVisible.value = true;
          }
        },
        { threshold: 0.1 }
      );
      
      observer.observe(targetRef.value);
    }
  });

  onUnmounted(() => {
    if (observer && targetRef.value) {
      observer.unobserve(targetRef.value);
    }
  });

  return { isVisible, targetRef };
}