<!-- src/pages/profile/P_Profile.vue -->
<template>
  <div class="min-h-screen bg-gray-100">
    <Header /> <!-- Agregamos el Header aquí -->
    <Navbar /> <!-- Agregamos el Navbar aquí -->
    <div class="container mx-auto py-8">
      <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        <C_Account />

      </div>
    </div>
    <Footer /> <!-- Agregamos el Footer aquí -->
  </div>
</template>

<script setup>
import Header from '../common/C_Header.vue'; // Importamos el Header
import Navbar from '../common/C_Navbar.vue'; // Importamos el Navbar
import Footer from '../common/C_Footer.vue'; // Importamos el Footer
import C_Account from './C_account.vue';

</script>

<style scoped>
.container {
  max-width: 1200px;
}
</style>