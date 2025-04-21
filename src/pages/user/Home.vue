<!-- src/pages/home/P_Home.vue -->
<template>
  <div>
    <HeroSection title="¡Consigue una pasantía con empresas líderes!"
      description="Desarrolla tus habilidades con el respaldo de grandes empresas aliadas a UTEPSA."
      bannerImage="https://picsum.photos/1920/1080" :showButton="true" buttonLink="/internships"
      buttonText="Ver Pasantías Disponibles" variant="fullscreen" />

    <section class="container mx-auto px-6 py-16 overflow-x-hidden">
      <LatestInternships />
    </section>

    <!-- Nueva sección de video -->
    <section class="bg-gray-50 py-16">
      <div class="container mx-auto px-4">
        <h2 class="text-3xl font-bold text-center mb-8">¿Cómo funciona nuestra bolsa de trabajo?</h2>
        <div class="max-w-4xl mx-auto aspect-video rounded-xl overflow-hidden shadow-2xl">
          <video 
            controls 
            class="w-full h-full object-cover"
          >
            <source src="/videos/video.mp4" type="video/mp4">
            Tu navegador no soporta el elemento de video.
          </video>
        </div>
      </div>
    </section>

    <section class="h-1/2">
      <TestimonialsPage />
    </section>
    <div class="content-container">
      <FAQ />
    </div>
  </div>
</template>

<script setup>
import HeroSection from '@/components/user/UI/HeroSection.vue';
import LatestInternships from '@/components/user/UI/LatestInternships.vue';
import TestimonialsPage from '@/components/user/UI/TestimonialsPage.vue'; // Importamos el componente de testimonios
import FAQ from '@/components/user/UI/FAQ.vue';
</script>

<style scoped></style>