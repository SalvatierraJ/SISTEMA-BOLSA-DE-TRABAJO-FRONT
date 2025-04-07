<template>
  <div>
    <div class="bg-gray-100 w-full min-h-screen flex flex-col items-center">
      <HeroSection title="Pasantías Disponibles"
        description="Explora las oportunidades de pasantías con empresas líderes."
        bannerImage="/banners/pasantia-principal.jpg" variant="normal" />
      <div class="mb-5 w-full max-w-6xl px-4">
        <div class="mb-6 flex justify-between">
          <!-- Filtros -->
          <div class="flex space-x-5 mt-5 md:mx-3">
            <select x-model="categoria"
              class="p-2 border border-gray-300 rounded-lg :hover:bg-gray-200 :hover:border-gray-400 in-focus:border-gray-400">
              <option value="">Todas las Categorías</option>
              <option value="Tecnología">Tecnología</option>
              <option value="Marketing">Marketing</option>
              <option value="Administración">Administración</option>
            </select>
            <select x-model="empresa"
              class="p-2 border border-gray-300 rounded-lg :hover:bg-gray-200 :hover:border-gray-400 in-focus:border-gray-400">
              <option value="">Todas las Empresas</option>
              <option value="Google">Google</option>
              <option value="Microsoft">Microsoft</option>
              <option value="Facebook">Facebook</option>
            </select>
          </div>
        </div>
        <div>
          <p class="text-left mb-4 mt-4 px-4 text-lg font-normal">
            Existen 20 pasantías disponibles:
          </p>
          <div
            class="grid grid-cols-1 p-4 overflow-hidden sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-4">
            <InternshipCard v-for="internship in allInterships" :key="internship.id" :internship="internship"
              class="animate-fadeIn" />
          </div>
        </div>
        
        <!-- - -->
        <div class="flex justify-center mt-6 space-x-4">
          <button @click="prevPage" :disabled="currentPage === 1" 
            class="px-4 py-2 bg-gray-300 rounded hover:bg-gray-400 disabled:opacity-50">
            Anterior
          </button>
          <span class="px-4 py-2">Página {{ currentPage }} de {{ totalPages }}</span>
          <button @click="nextPage" :disabled="currentPage === totalPages" 
            class="px-4 py-2 bg-gray-300 rounded hover:bg-gray-400 disabled:opacity-50">
            Siguiente
          </button>
        </div>
        <!--  -->
      </div>
    </div>
  </div>
</template>

<script>
import HeroSection from "@/components/user/UI/HeroSection.vue";
import InternshipCard from "@/components/user/UI/InternshipCard.vue";

export default {
  name: "Internships",
  components: {
    HeroSection,
    InternshipCard
  },
  data() {
    return {
      allInterships: [],
      itemsPerPage: 12, // 3 filas x 4 columnas en pantallas grandes
      currentPage: 1
    };
  },
  computed: {
    totalPages() {
      return Math.ceil(this.allInterships.length / this.itemsPerPage);
    },
    paginatedCompanies() {
      const startIndex = (this.currentPage - 1) * this.itemsPerPage;
      return this.allInterships.slice(startIndex, startIndex + this.itemsPerPage);
    }
  },
  mounted() {
    fetch('/data.json')
      .then(response => response.json())
      .then(data => {
        this.allInterships = data.Internship;
        console.log("LDKAJSLDKJALSkd");
      })
      .catch(error => {
        console.error('Error al cargar las empresas:', error);
      });
  },
  methods: {
    scrollToTop() {
      window.scrollTo({ top: 0, behavior: "smooth" }); // Asegura que suba completamente
    },
    prevPage() {
      if (this.currentPage > 1) {
        this.currentPage--;
        this.$nextTick(() => this.scrollToTop()); // Espera a que Vue actualice el DOM antes de hacer scroll
      }
    },
    nextPage() {
      if (this.currentPage < this.totalPages) {
        this.currentPage++;
        this.$nextTick(() => this.scrollToTop()); // Asegura que el scroll se haga después del cambio de página
      }
    }
  }
};
</script>

<style scoped></style>