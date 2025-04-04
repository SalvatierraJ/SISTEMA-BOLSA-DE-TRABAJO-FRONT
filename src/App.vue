<script setup>
import HelloWorld from './components/UI/HelloWorld.vue'
</script>

<template>
  <div class="bg-red-100 min-h-screen flex items-center justify-center">
  <img src="./assets/svg/vue.svg" alt="">
  </div>
  <HelloWorld msg="Vite + Vue" />
</template>

<style scoped>
.logo {
  height: 6em;
  padding: 1.5em;
  will-change: filter;
  transition: filter 300ms;
}
.logo:hover {
  filter: drop-shadow(0 0 2em #646cffaa);
}
.logo.vue:hover {
  filter: drop-shadow(0 0 2em #42b883aa);
}
</style>
