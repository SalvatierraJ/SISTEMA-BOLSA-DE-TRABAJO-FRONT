<!-- src/pages/home/P_Home.vue -->
<template>
  <div>
    <HeroSection title="¡Consigue una pasantía con empresas líderes!"
      description="Desarrolla tus habilidades con el respaldo de grandes empresas aliadas a UTEPSA."
      bannerImage="/banners/pasantia-principal.jpg" :showButton="true" buttonLink="/internships"
      buttonText="Ver Pasantías Disponibles" variant="fullscreen" />

    <section class="container mx-auto px-6 py-16 overflow-x-hidden">
      <LatestInternships />
    </section>
    <section>

    </section>
    <section class="h-1/2">
      <TestimonialsPage /> <!-- Llamamos al componente de testimonios aquí -->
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