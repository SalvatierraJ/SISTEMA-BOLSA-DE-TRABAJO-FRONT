<!-- src/home/C_HeroSection.vue -->
<template>
  <div class="hero-section text-white text-center py-16">
    <h1 class="text-3xl font-bold mb-4">¡Consigue una pasantía con empresas líderes!</h1>
    <p class="mb-8">Desarrolla tus habilidades con el respaldo de grandes empresas afiliadas a UTEPSA</p>
    <router-link to="/internships" class="btn bg-white bg-opacity-80 text-[#3B82F6] font-bold py-2 px-4 rounded transition-transform duration-300 hover:bg-opacity-100 hover:scale-105">Ver pasantías disponibles</router-link>
  </div>
</template>

<script>
export default {
  name: 'HeroSection'
}
</script>

<style scoped>
.hero-section {
  background-image: url('@/assets/banners/pasantia-banner.jpg');
  background-repeat: no-repeat;
  background-size: cover;
  background-position: center;
}
</style>