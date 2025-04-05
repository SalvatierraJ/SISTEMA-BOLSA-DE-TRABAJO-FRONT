<!-- src/pages/internships/C_InternshipsHeroSection.vue -->
<template>
  <div class="relative w-full overflow-hidden">
    <img src="../../../assets/banners/pasantia-banner.jpg" alt="Pasantía Banner" class="w-full h-auto block">
    <div class="absolute inset-0 flex flex-col justify-center items-center text-white text-center py-8">
      <h1 class="text-5xl font-bold uppercase mt-1 mb-1">Pasantías Disponibles</h1>
      <p class="mt-2">Explora las oportunidades de pasantías con empresas líderes y desarrolla tus habilidades profesionales.</p>
    </div>
  </div>
</template>

<script>
export default {
  name: 'InternshipsHeroSection'
}
</script>

<style scoped>
h1 {
  margin: 0; /* Elimina cualquier margen predeterminado */
  padding: 0; /* Elimina cualquier padding predeterminado */
  line-height: 1.2; /* Ajusta la altura de línea si es necesario */
}
</style>