<script setup>
const microfrontendUrl = import.meta.env.VITE_MICROFRONTEND_URL;
</script>
<template>
  <section class="min-h-screen flex flex-col items-center justify-center">
    <iframe src="microfrontendUrl" width="100%" height="800" loading="lazy"></iframe>
  </section>
</template>
