<script setup>
import { ref, onMounted } from 'vue'
import { useMultimediaStore } from '@/stores/MultimediaStore'

const props = defineProps({
  title: {
    type: String,
    required: true
  },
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

const multimediaStore = useMultimediaStore()
const activeHeroImage = ref('')

onMounted(async () => {
  try {
    await multimediaStore.fetchHeroIcons()
    const activeHero = multimediaStore.multimediaItems.find(item => item.Tipo === 'heroicon' && item.Estado === 'Activo')
    if (activeHero) {
      activeHeroImage.value = `http://sistema-bolsa-de-trabajo-backend.test/${activeHero.Nombre}`
    } else {
      activeHeroImage.value = props.bannerImage
    }
  } catch (error) {
    console.error('Error al cargar la imagen del hero:', error)
    activeHeroImage.value = props.bannerImage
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
    <img v-if="bannerType === 'custom'" :src="activeHeroImage" :alt="title" :class="[
      'w-full h-full object-cover',
      variant === 'fullscreen' ? '' : 'brightness-75'
    ]" />

    <!-- Contenido encima -->
    <div class="text-white absolute inset-0 flex flex-col justify-center items-center overflow-hidden text-center px-4">
      <h1
        :class="variant === 'fullscreen' ? 'text-3xl md:text-4xl font-extrabold mb-4 overflow-hidden' : 'text-2xl md:text-3xl font-bold overflow-hidden text-white'">
        {{ title }}
      </h1>
      <p class="text-lg text-white" :class="variant === 'fullscreen' ? 'mb-6' : 'mt-2'">{{ description }}</p>

      <!-- Botón opcional -->
      <router-link v-if="showButton" :to="buttonLink"
        class="bg-[#cf152d] text-white font-bold px-6 py-3 rounded-lg hover:bg-gray-200 transition mt-4">
        {{ buttonText }}
      </router-link>
    </div>
  </div>
</template>
