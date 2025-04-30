<template>
  <div ref="cardRef" :class="['relative rounded-xl shadow-lg p-6 flex flex-col gap-4', bg, textColor, $attrs.class]">
    <svg v-if="quote" xmlns="http://www.w3.org/2000/svg" fill="currentColor"
      class="absolute top-4 right-4 w-8 h-8 opacity-20" viewBox="0 0 16 16">
      <path
        d="M6.854 5.146a.5.5 0 0 0-.708.708l2.147 2.146H1.5a.5.5 0 0 0 0 1h6.793L6.146 11.146a.5.5 0 1 0 .708.708l3-3a.5.5 0 0 0 0-.708l-3-3z" />
    </svg>
    <div class="flex items-center gap-4">
      <img :src="image" alt="user image" class="w-10 h-10 rounded-full border-2 border-gray-300" />
      <div>
        <p class="font-semibold text-sm leading-tight" :class="{ 'text-gray-800': textColor === 'text-black' }">{{ name }}
        </p>
        <p class="text-xs opacity-60 leading-tight" :class="{ 'text-gray-600': textColor === 'text-black' }">{{ title }}
        </p>
      </div>
    </div>
    <div>
      <h4 class="text-lg font-semibold leading-snug mb-2" :class="{ 'text-gray-900': textColor === 'text-black' }">{{
        headline }}</h4>
      <p class="text-sm opacity-80 leading-relaxed" :class="{ 'text-gray-700': textColor === 'text-black' }">“ {{ review
        }} ”</p>
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue'
import { useMotion } from '@vueuse/motion'

const cardRef = ref()
useMotion(cardRef, {
  initial: { opacity: 0, y: 20 },
  enter: { opacity: 1, y: 0, transition: { duration: 0.6 } },
})

const props = defineProps({
  name: String,
  title: String,
  image: String,
  headline: String,
  review: String,
  bg: String,
  textColor: String,
  quote: { type: Boolean, default: false }
})
</script>

<style scoped></style>