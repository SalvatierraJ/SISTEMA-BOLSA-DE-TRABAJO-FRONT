<script setup>
import { ref, onMounted } from 'vue'
import { useMultimediaStore } from '@/stores/MultimediaStore'

const props = defineProps({
  title: {
    type: String,
    required: true
  },
  objectFit: {
    type: String,
    default: 'cover',
    validator: value => ['cover', 'contain', 'fill', 'none', 'scale-down'].includes(value)
  }
  ,
  description: {
    type: String,
    required: true
  },
  bannerType: {
    type: String,
    default: 'custom',
    validator: value => ['image', 'custom'].includes(value)
  },
  bannerImage: {
    type: String,
    default: ''
  },
  buttonText: {
    type: String,
    default: ''
  },
  buttonLink: {
    type: String,
    default: ''
  },
  showButton: {
    type: Boolean,
    default: false
  },
  customClass: {
    type: String,
    default: ''
  },
  variant: {
    type: String,
    default: 'normal',
    validator: value => ['fullscreen', 'normal'].includes(value)
  }
})

</script>
<template>
  <div :class="[
    variant === 'fullscreen' ? 'h-screen' : 'h-56 ',
    'relative w-full overflow-hidden',
    customClass
  ]">
    <!-- Imagen de fondo -->
    <img v-if="bannerType === 'custom'" :src="bannerImage" :alt="title" :class="[
      `w-full h-full object-${objectFit}`,
      variant === 'fullscreen' ? '' : 'brightness-75'
    ]" />

    <!-- Contenido encima -->
    <div
      class="text-red-600 absolute inset-0 flex flex-col justify-center items-center overflow-hidden text-center px-4">
      <h1
        :class="variant === 'fullscreen' ? 'text-3xl md:text-4xl font-extrabold mb-4 overflow-hidden' : 'text-2xl md:text-3xl font-bold overflow-hidden text-red-600'">
        {{ title }}
      </h1>
      <p class="text-lg text-red-600" :class="variant === 'fullscreen' ? 'mb-6' : 'mt-2'">{{ description }}</p>

      <!-- Botón opcional -->
      <router-link v-if="showButton" :to="buttonLink"
        class="bg-[#cf152d] text-white font-bold px-6 py-3 rounded-lg hover:bg-gray-200 transition mt-4">
        {{ buttonText }}
      </router-link>
    </div>
  </div>
</template>
