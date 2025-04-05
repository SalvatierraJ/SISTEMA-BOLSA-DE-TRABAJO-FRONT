<!-- src/pages/home/P_Home.vue -->
<template>
  <div>
    <Navbar /> <!-- Agregamos el Navbar aquí -->
    <HeroSection />
    <section class="container mx-auto px-6 py-16 overflow-x-hidden">
      <LatestInternships />
    </section>
    <section class="h-1/2">
      <TestimonialsPage /> <!-- Llamamos al componente de testimonios aquí -->
    </section>
    <div class="content-container">
      <FAQPreview />
    </div>
    <FooterC />
  </div>
</template>

<script setup>
import Navbar from '@/components/user/UI/Nabvar.vue'; // Importamos el Navbar
import HeroSection from '@/components/user/UI/HeroSection.vue';
import LatestInternships from '@/components/user/UI/LatestInternships.vue';
import TestimonialsPage from '@/components/user/UI/TestimonialsPage.vue'; // Importamos el componente de testimonios
import FAQPreview from '@/components/user/UI/FAQPreview.vue';
import FooterC from '@/components/user/UI/Footer.vue'; // Importamos el Footer
</script>

<style scoped>
</style>