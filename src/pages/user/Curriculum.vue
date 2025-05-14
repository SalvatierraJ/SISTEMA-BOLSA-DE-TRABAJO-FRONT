<script setup>
import { ref } from 'vue';

const token = localStorage.getItem('token');
const baseUrl = import.meta.env.VITE_MICROFRONTEND_URL;

// Agrega el token como parámetro en la URL
const iframeSrc = ref(`${baseUrl}?token=${encodeURIComponent(token)}`);
</script>

<template>
<section class="min-h-screen h-screen w-screen overflow-hidden m-0 p-0 flex justify-center items-center">
  <iframe
    :src="iframeSrc"
    class="w-full h-full max-w-full border-none"
    loading="lazy"
  ></iframe>
</section>
</template>

