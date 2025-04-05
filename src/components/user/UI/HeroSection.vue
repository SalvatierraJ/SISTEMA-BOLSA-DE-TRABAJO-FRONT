<template>
  <div :class="['relative w-full overflow-hidden', customClass]">
    <div :class="[bannerType === 'image' ? 'hero-section' : '']">
      <img v-if="bannerType === 'custom'" :src="bannerImage" :alt="title" class="w-full h-auto block">
      <div class="absolute inset-0 flex flex-col justify-center items-center text-white text-center py-8">
        <h1 class="text-3xl md:text-5xl font-bold uppercase mt-1 mb-1">{{ title }}</h1>
        <p class="mt-2">{{ description }}</p>
        <router-link v-if="buttonLink" :to="buttonLink" class="btn bg-white bg-opacity-80 text-[#3B82F6] font-bold py-2 px-4 rounded transition-transform duration-300 hover:bg-opacity-100 hover:scale-105 mt-4">
          {{ buttonText }}
        </router-link>
      </div>
    </div>
  </div>
</template>

<script>
export default {
  name: 'HeroSection',
  props: {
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
      default: 'image',
      validator: value => ['image', 'custom'].includes(value)
    },
    bannerImage: {
      type: String,
      default: ''
    },
    buttonLink: {
      type: String,
      default: ''
    },
    buttonText: {
      type: String,
      default: ''
    },
    customClass: {
      type: String,
      default: ''
    }
  }
}
</script>

<style scoped>
.hero-section {
  background-image: url('@/assets/banners/pasantia-banner.jpg');
  background-repeat: no-repeat;
  background-size: cover;
  background-position: center;
  min-height: 300px;
}

h1 {
  margin: 0;
  padding: 0;
  line-height: 1.2;
}
</style>