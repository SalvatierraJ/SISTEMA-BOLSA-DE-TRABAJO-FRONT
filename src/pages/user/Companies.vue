<template>
  <div>
    <Navbar />
    <div class="bg-gray-100 w-full min-h-screen flex flex-col items-center">
      <div class="mb-5 w-full max-w-6xl px-3">
        
        <!-- SearchBar con ID para desplazamiento -->
        <SearchBar id="search-bar" />
        
        <div class="grid grid-cols-1 p-3 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          <BusinessCard v-for="company in paginatedCompanies" :key="company.id" :company="company" class="animate-fadeIn" />
        </div>
        
        <div v-if="loading" class="flex justify-center mt-5 overflow-hidden">
          <div class="spinner border-t-4 border-blue-500 rounded-full w-12 h-12 animate-spin"></div>
        </div>
        
        <!-- Controles de paginación -->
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

      </div>
    </div>
    <FooterC />
  </div>
</template>

<script>
import Navbar from '@/components/user/UI/Nabvar.vue';
import FooterC from '@/components/user/UI/Footer.vue';
import SearchBar from '@/components/user/UI/SearchBar.vue';
import BusinessCard from '@/components/user/UI/BussinessCard.vue';

export default {
  name: 'Companies',
  components: {
    Navbar,
    FooterC,
    SearchBar,
    BusinessCard
  },
  data() {
    return {
      allCompanies: [],
      itemsPerPage: 12, // 3 filas x 4 columnas en pantallas grandes
      currentPage: 1,
      loading: false
    };
  },
  computed: {
    totalPages() {
      return Math.ceil(this.allCompanies.length / this.itemsPerPage);
    },
    paginatedCompanies() {
      const startIndex = (this.currentPage - 1) * this.itemsPerPage;
      return this.allCompanies.slice(startIndex, startIndex + this.itemsPerPage);
    }
  },
  mounted() {
    fetch('/data.json')
      .then(response => response.json())
      .then(data => {
        this.allCompanies = data.companies;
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

<style scoped>
</style>
