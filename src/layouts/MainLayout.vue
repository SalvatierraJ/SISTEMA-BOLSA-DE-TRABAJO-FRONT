<template>
    <div class="layout-container">
      <header>
        <Navbar />
      </header>
      <main>
        <router-view />
        </main>
      <footer>
        <FooterC />
      </footer>
    </div>
  </template>
  
  <script setup>
  import Navbar from '@/components/user/UI/Nabvar.vue';
  import FooterC from '@/components/user/UI/Footer.vue';
  </script>
  
  <style scoped>
  .layout-container {
    display: flex;
    flex-direction: column;
    min-height: 100vh; /* Asegura que el contenedor ocupe al menos toda la altura de la ventana */
  }
  
  main {
    flex-grow: 1; /* Permite que el main crezca para ocupar el espacio restante */
  }
  
  footer {
    text-align: center; /* O la alineación del texto que desees */
    position: sticky;
    bottom: 0;
  }
  </style>