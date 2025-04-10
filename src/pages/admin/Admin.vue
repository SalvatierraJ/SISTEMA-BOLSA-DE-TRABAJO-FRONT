<!-- src/pages/dmin/P_Admin.vue -->
 <!-- Pagina admin -->
<template>
    <div class="flex">
      <C_Sidebar />
      <div class="flex-grow p-4">
        <router-view />
      </div>
    </div>
</template>

<script setup>
import C_Sidebar from '@/components/admin/UI/Sidebar.vue';

</script>

<style scoped>
  /* Estilos adicionales si los necesitas */
</style>