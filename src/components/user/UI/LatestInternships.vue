<template>
  <h2 class="text-4xl font-bold text-gray-800 text-center mb-12">
    Pasantías Disponibles
  </h2>
  <div class=" py-10">
    <!-- Contenedor del Carrusel -->
    <div
      class="relative w-full max-w-screen-lg lg:max-w-screen-xl mx-auto overflow-hidden h-3/4 flex items-center px-4 sm:px-6 lg:px-8"
    >
      <!-- Flechas de navegación -->
      <button
        class="absolute left-2 sm:left-4 top-1/2 transform -translate-y-1/2 bg-gray-300 p-2 sm:p-3 rounded-full shadow hover:bg-gray-400 border-none"
        @click="prevSlide"
      >
        ❮
      </button>
      <button
        class="absolute right-2 sm:right-4 top-1/2 transform -translate-y-1/2 bg-gray-300 p-2 sm:p-3 rounded-full shadow hover:bg-gray-400 border-none"
        @click="nextSlide"
      >
        ❯
      </button>

      <!-- Carrusel de Pasantías -->
      <transition-group
        tag="div"
        class="flex justify-center items-center gap-4 sm:gap-6 md:gap-8 w-full transition-transform duration-500 ease-in-out pt-10"
        :name="animationType"
      >
        <div
          v-for="(internship, index) in visibleInternships"
          :key="`internship-${internship.id || index}`"
          class="bg-white rounded-xl shadow-lg overflow-hidden transition transform hover:scale-105 flex-shrink-0"
          :class="isMobile ? 'w-full' : 'w-1/4'"
        >
          <img
            :src="
              internship.image ||
              'https://source.unsplash.com/500x300/?technology,office'
            "
            alt="Imagen Pasantía"
            class="w-full h-48 object-cover"
          />
          <div class="p-5">
            <h6 class="text-blue-500 font-semibold uppercase text-sm mb-2">
              Oportunidad de Pasantía
            </h6>
            <h4 class="text-xl font-bold text-gray-900 mb-4">
              {{ internship.Category }}
            </h4>
            <p class="text-gray-600 text-base leading-relaxed mb-2">
              Aplica tus conocimientos en {{ internship.Title }}.
              {{ internship.Location }}.
            </p>
            <a
              href="#"
              class="block w-full text-center bg-[#cf152d] text-white px-4 py-2 rounded-lg font-semibold text-sm hover:bg-[#cf152d] transition"
            >
              Más Información
            </a>
          </div>
        </div>
      </transition-group>
    </div>
  </div>
</template>

<script>
export default {
  name: "LatestInternships",
  data() {
    return {
      internships: [],
      currentIndex: 0,
      animationType: "slide",
      isMobile: window.innerWidth < 768,
    };
  },
  computed: {
    visibleInternships() {
      return [...this.internships, ...this.internships.slice(0, 3)].slice(
        this.currentIndex,
        this.currentIndex + 3
      );
    },
  },
  mounted() {
    fetch("/data.json")
      .then((response) => response.json())
      .then((data) => {
        this.internships = data.Internship;
      })
      .catch((error) => console.error("Error al cargar las pasantías:", error));

    window.addEventListener("resize", this.checkScreenSize);
  },
  beforeUnmount() {
    window.removeEventListener("resize", this.checkScreenSize);
  },
  methods: {
    nextSlide() {
      this.currentIndex = (this.currentIndex + 1) % this.internships.length;
    },
    prevSlide() {
      this.currentIndex =
        (this.currentIndex - 1 + this.internships.length) %
        this.internships.length;
    },
    checkScreenSize() {
      this.isMobile = window.innerWidth < 768;
    },
  },
};
</script>

<style scoped>
/* Animaciones de Transición */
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
  /* En móviles, pasantías en columna */
  .slide-enter-from {
    transform: translateY(100%);
  }
  .slide-leave-to {
    transform: translateY(-100%);
  }
}

/* Estilos de las Flechas */
button {
  font-size: 24px;
  cursor: pointer;
  background-color: rgba(128, 128, 128, 0.8);
  transition: background-color 0.3s ease;
}

button:hover {
  background-color: rgba(128, 128, 128, 1);
}
</style>
