<!-- src/pages/profile/P_Profile.vue -->
<template>
  <div class="min-h-screen bg-gray-100">
    <Navbar /> <!-- Agregamos el Navbar aquí -->
    <div class="container mx-auto py-8">
      <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        <C_Account />

      </div>
    </div>
    <FooterC /> <!-- Agregamos el Footer aquí -->
  </div>
</template>

<script setup>
import Navbar from '@/components/user/UI/Nabvar.vue'; // Importamos el Navbar
import FooterC from '@/components/user/UI/Footer.vue'; // Importamos el Footer

</script>

<style scoped>
.container {
  max-width: 1200px;
}
</style>