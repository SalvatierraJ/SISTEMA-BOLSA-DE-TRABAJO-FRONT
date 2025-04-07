<template>
    <header>
        <Navbar />
    </header>
    <main>
        <router-view />
        <!-- Aquí se renderizará el contenido de las páginas hijas -->
    </main>
    <footer>
        <FooterC />
    </footer>
</template>
<script setup>
import Navbar from '@/components/user/UI/Nabvar.vue';
import FooterC from '@/components/user/UI/Footer.vue';
</script>