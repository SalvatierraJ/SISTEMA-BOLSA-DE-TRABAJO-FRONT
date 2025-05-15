<script setup>
import { useRoute } from 'vue-router';
import { onMounted, watch } from 'vue';
import ChatbotFAQ from '@/components/user/UI/chatbotFAQ.vue';
import ConfirmDialog from 'primevue/confirmdialog';
const route = useRoute();
import { useToast } from 'primevue/usetoast';

onMounted(() => {
  const toast = useToast();

  const params = new URLSearchParams(window.location.search);
  const error = params.get('error');
  const description = params.get('error_description');

  if (error && description) {
    toast.add({
      severity: 'error',
      summary: 'Inicio de sesión fallido',
      detail: decodeURIComponent(description),
      life: 6000
    });

    // Limpia la URL (quita los errores de la barra de direcciones)
    window.history.replaceState({}, document.title, window.location.pathname);
  }
});
watch(
  () => route.meta.layout,
  (layout) => {
    if (layout === 'admin') {
      import('@/assets/styles.scss');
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
