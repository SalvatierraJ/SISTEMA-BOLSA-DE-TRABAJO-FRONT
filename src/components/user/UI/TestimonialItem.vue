<template>
  <div class="testimonial-card relative bg-white/80 backdrop-blur-sm border border-gray-300 shadow-xl rounded-xl p-4 transition-all duration-500 transform hover:-translate-y-3 hover:shadow-2xl animated-float">
    <div class="flex items-center space-x-4 mb-4">
      <img class="h-12 w-12 rounded-full object-cover border-4 border-blue-500" :src="testimonial.avatar" alt="avatar" />
      <div>
        <p class="text-xl font-bold text-gray-800">{{ testimonial.name }}</p>
        <p class="text-sm text-gray-500">{{ testimonial.title }}</p>
      </div>
    </div>
    <div class="text-gray-700 text-base italic text-center">
      "{{ testimonial.message }}"
    </div>
  </div>
</template>

<script>
export default {
  name: 'TestimonialItem',
  props: {
    testimonial: {
      type: Object,
      required: true
    }
  }
}
</script>

<style scoped>
/* Efecto Glassmorphism */
.testimonial-card {
  background: rgba(255, 255, 255, 0.15);
  backdrop-filter: blur(5px);
  border: 1px solid rgba(255, 255, 255, 0.3);
}
</style>
