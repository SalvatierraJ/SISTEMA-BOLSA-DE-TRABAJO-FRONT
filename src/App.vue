<script setup>
import { useRoute } from 'vue-router';
import { onMounted, watch } from 'vue';
import ChatbotFAQ from '@/components/user/UI/ChatbotFAQ.vue';
import ConfirmDialog from 'primevue/confirmdialog';
const route = useRoute();

watch(
  () => route.meta.layout,
  (layout) => {
    if (layout === 'admin') {
      import('@/assets/styles.scss'); // 👈 se carga solo si estás en admin
    }
  },
  { immediate: true }
);
</script>
<template>
  <div class="app-background flex flex-col min-h-screen">
    <ConfirmDialog  appendTo="body"/> 
    <router-view />
    <ChatbotFAQ />
    <TestimonioPopup />
  </div>
</template>
<style>
</style>
