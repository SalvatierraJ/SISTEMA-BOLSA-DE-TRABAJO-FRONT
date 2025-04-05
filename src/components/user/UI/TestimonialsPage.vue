<template>
  <div class="bg-gray-200 py-10">
    <h2 class="text-2xl font-bold text-center mb-4 text-gray-800">
      Testimonios de Estudiantes
    </h2>
    <div class="relative max-w-5xl mx-auto overflow-hidden h-3/4 flex items-center p-5">
      <!-- Contenedor de Testimonios -->
      <transition-group 
        tag="div" 
        class="flex gap-4 w-full transition-transform duration-500 ease-in-out pt-10"
        :class="{'flex-col': isMobile, 'flex-row': !isMobile}"
        :name="animationType">
        <C_TestimonialItem          v-for="testimonial in visibleTestimonials"
          :key="testimonial.id"
          :testimonial="testimonial"
          class="flex-shrink-0"
          :class="isMobile ? 'w-full' : 'w-1/3'">
          </C_TestimonialItem>
          
      </transition-group>
    </div>
  </div>
</template>

<script>
import TestimonialItem from "@/components/user/UI/TestimonialItem.vue";
export default {
  name: "TestimonialsPage",
  components: { TestimonialItem },
  data() {
    return {
      testimonials: [],
      currentIndex: 0,
      animationType: "slide",
      interval: null,
      isMobile: window.innerWidth < 768
    };
  },
  computed: {
    visibleTestimonials() {
      return [
        ...this.testimonials,
        ...this.testimonials.slice(0, 3)
      ].slice(this.currentIndex, this.currentIndex + 3);
    },
  },
  mounted() {
    fetch("/data.json")
      .then((response) => response.json())
      .then((data) => {
        this.testimonials = data.testimonials.slice(0, 10); // Obtener solo 10 testimonios
        this.startAutoSlide();
        console.log("Testimonios cargados:", this.testimonials);
      })
      .catch((error) => {
        console.error("Error al cargar los testimonios:", error);
      });
    window.addEventListener("resize", this.checkScreenSize);
  },
  beforeUnmount() {
    clearInterval(this.interval);
    window.removeEventListener("resize", this.checkScreenSize);
  },
  methods: {
    startAutoSlide() {
      this.interval = setInterval(this.nextTestimonial, 5000);
    },
    nextTestimonial() {
      this.currentIndex = (this.currentIndex + 1) % this.testimonials.length;
    },
    checkScreenSize() {
      this.isMobile = window.innerWidth < 768;
    }
  },
};
</script>

<style scoped>
/* Animación deslizante */
.slide-enter-active,
.slide-leave-active {
  transition: transform 0.5s ease-in-out, opacity 0.5s ease-in-out;
}

.slide-enter-from {
  transform: translateX(100%);
  opacity: 0;
}

.slide-leave-to {
  transform: translateX(-100%);
  opacity: 0;
}

@media (max-width: 768px) {
  /* En móviles, testimonios en columna */
  .slide-enter-from {
    transform: translateY(100%);
  }
  .slide-leave-to {
    transform: translateY(-100%);
  }
}
</style>
