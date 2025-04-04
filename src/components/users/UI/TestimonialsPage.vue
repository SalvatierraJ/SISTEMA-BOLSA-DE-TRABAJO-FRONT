<template>
  <div class="testimonials-page">
    <h2 class="text-2xl font-bold text-center mb-4">Testimonios de Estudiantes</h2>
    <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-4">
      <!-- Testimonial Item integrated directly -->
      <div v-for="testimonial in testimonials" 
           :key="testimonial.id" 
           class="max-w-sm mx-auto bg-white shadow-lg rounded-lg overflow-hidden">
        <div class="sm:flex sm:items-center px-6 py-4">
          <div class="flex items-center space-x-4 p-4 rounded-lg">
            <img class="h-16 w-16 rounded-full object-cover" :src="testimonial.avatar" alt="avatar" />
            <div>
              <p class="text-xl font-semibold">{{ testimonial.name }}</p>
              <p class="text-sm text-gray-600">{{ testimonial.title }}</p>
            </div>
          </div>
        </div>
        <div class="px-6 py-4">
          <p class="text-gray-700 text-base italic">{{ testimonial.message }}</p>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
export default {
  name: 'C_TestimonialsPage',
  data() {
    return {
      testimonials: []
    }
  },
  mounted() {
    fetch('/data.json')
      .then(response => response.json())
      .then(data => {
        this.testimonials = data.testimonials;
      })
      .catch(error => {
        console.error('Error al cargar los testimonios:', error);
      });
  }
}
</script>

<style scoped>
.testimonials-page {
  background-color: #E5E7EB;
  padding: 1cm;
}

.max-w-sm {
  box-shadow: 0 4px 8px rgba(0, 0, 0, 0.1), 0 6px 20px rgba(0, 0, 0, 0.1);
}
</style>