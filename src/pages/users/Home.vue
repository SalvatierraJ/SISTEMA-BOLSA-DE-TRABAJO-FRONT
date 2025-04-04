<!-- src/pages/home/P_Home.vue -->
<template>
  <div>
    <Header /> <!-- Agregamos el Header aquí -->
    <Navbar /> <!-- Agregamos el Navbar aquí -->
    <C_HeroSection />
    <section class="container mx-auto px-6 py-16 overflow-x-hidden">
      <C_LatestInternships />
    </section>
    <section class="h-1/2">
      <C_TestimonialsPage /> <!-- Llamamos al componente de testimonios aquí -->
    </section>
    <div class="content-container">
      <C_FAQPreview />
    </div>
    <Footer /> <!-- Agregamos el Footer aquí -->
  </div>
</template>

<script>
import Header from '../common/C_Header.vue'; // Importamos el Header
import Navbar from '../common/C_Navbar.vue'; // Importamos el Navbar
import C_HeroSection from './C_HeroSection.vue';
import C_LatestInternships from './C_LatestInternships.vue';
import C_TestimonialsPage from './C_TestimonialsPage.vue'; // Importamos el componente de testimonios
import C_FAQPreview from './C_FAQPreview.vue';
import Footer from '../common/C_Footer.vue'; // Importamos el Footer

export default {
  name: 'Home',
  components: {
    Header,
    Navbar,
    C_HeroSection,
    C_LatestInternships,
    C_TestimonialsPage, // Registramos el componente de testimonios
    C_FAQPreview,
    Footer
  }
}
</script>

<style scoped>
</style>