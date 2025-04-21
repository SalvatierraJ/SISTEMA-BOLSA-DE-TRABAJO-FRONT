<template>
    <div>
      <div class="bg-gray-100 w-full min-h-screen flex flex-col items-center">
        <HeroSection title="Trabajos Disponibles"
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
              Existen 20 Trabajos disponibles:
            </p>
            <div
              class="grid md:grid-cols-3 gap-8 p-4 overflow-hidden">
              <InternshipCard v-for="internship in allInterships" :key="internship.id" :internship="internship"
                class="animate-fadeIn" />
            </div>
          </div>
          
              <!-- Controles de paginación -->
        <div class="flex justify-center items-center mt-10 gap-6">
    <button
      @click="prevPage"
      :disabled="currentPage === 1"
      class="flex items-center gap-2 px-6 py-2 bg-[#cf152d] text-white rounded-full shadow-md hover:bg-[#cf152d] transition disabled:bg-[#cf152d] disabled:cursor-not-allowed disabled:shadow-none"
    >
      <svg xmlns="http://www.w3.org/2000/svg" class="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 19l-7-7 7-7" />
      </svg>
      Anterior
    </button>
  
    <div class="bg-white px-6 py-2 rounded-full shadow-inner text-gray-700 font-semibold text-base">
      Página {{ currentPage }} de {{ totalPages }}
    </div>
  
    <button
      @click="nextPage"
      :disabled="currentPage === totalPages"
      class="flex items-center gap-2 px-6 py-2 bg-[#cf152d] text-white rounded-full shadow-md hover:bg-[#cf152d] transition disabled:bg-gray-300 disabled:cursor-not-allowed disabled:shadow-none"
    >
      Siguiente
      <svg xmlns="http://www.w3.org/2000/svg" class="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 5l7 7-7 7" />
      </svg>
    </button>
  </div>
          <!--  -->
        </div>
      </div>
    </div>
  </template>
  
  <script>
  import HeroSection from "@/components/user/UI/HeroSection.vue";
  import JobCard from "@/components/user/UI/JobCard.vue";
  
  export default {
    name: "Jobs",
    components: {
      HeroSection,
      JobCard
    },
    data() {
      return {
        allJobs: [],
        itemsPerPage: 10, // 3 filas x 4 columnas en pantallas grandes
        currentPage: 1
      };
    },
    computed: {
      totalPages() {
        return Math.ceil(this.allJobs.length / this.itemsPerPage);
      },
      paginatedCompanies() {
        const startIndex = (this.currentPage - 1) * this.itemsPerPage;
        return this.allJobs.slice(startIndex, startIndex + this.itemsPerPage);
      }
    },
    mounted() {
      fetch('/data.json')
        .then(response => response.json())
        .then(data => {
          this.allJobs = data.Job;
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