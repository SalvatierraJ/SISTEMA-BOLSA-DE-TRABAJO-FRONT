<script setup>
import { ref } from 'vue';

const token = localStorage.getItem('token');
const baseUrl = import.meta.env.VITE_MICROFRONTEND_URL;

// Agrega el token como parámetro en la URL
const iframeSrc = ref(`${baseUrl}?token=${encodeURIComponent(token)}`);
</script>

<template>
  <section class="min-h-screen flex flex-col items-center justify-center">
    <iframe :src="iframeSrc" width="100%" height="800" loading="lazy"></iframe>
  </section>
</template>

