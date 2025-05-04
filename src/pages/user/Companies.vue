<template>
  <div class="bg-gray-100 w-full min-h-screen flex flex-col items-center">
    <div class="mb-5 w-full max-w-6xl px-3">

      <!-- SearchBar con ID para desplazamiento -->
      <SearchBar id="search-bar" />

      <div class="grid grid-cols-1 p-3 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-3 xl:grid-cols-4 gap-6">
        <BusinessCard v-for="company in paginatedCompanies" :key="company.Id_Empresa" :company="company"
          class="animate-fadeIn" />
      </div>

      <!-- Controles de paginación -->
      <div class="flex justify-center items-center mt-10 gap-6">
  <button
    @click="prevPage"
    :disabled="currentPage === 1"
    class="flex items-center gap-2 px-6 py-2 bg-[#cf152d] text-white rounded-full shadow-md hover:bg-[#cf152d] transition disabled:bg-gray-300 disabled:cursor-not-allowed disabled:shadow-none"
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

    </div>
  </div>
</template>
<script>
import SearchBar from '@/components/user/UI/SearchBar.vue';
import BusinessCard from '@/components/user/UI/BussinessCard.vue';
import { useEmpresaStore } from '@/stores/companiesStore';

export default {
  name: 'Companies',
  components: {
    SearchBar,
    BusinessCard
  },
  data() {
    return {
      allCompanies: [],
      itemsPerPage: 12,
      currentPage: 1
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
  async mounted() {
    const empresaStore = useEmpresaStore();
    //await empresaStore.fetchEmpresas(); // Llama a la API
    if (!empresaStore) {
        console.error('Store no inicializado');
        return;
    }
    await empresaStore.fetchEmpresas();
    this.allCompanies = empresaStore.empresas; 
    console.log(this.allCompanies);
},
  methods: {
    scrollToTop() {
      window.scrollTo({ top: 0, behavior: "smooth" });
    },
    prevPage() {
      if (this.currentPage > 1) {
        this.currentPage--;
        this.$nextTick(() => this.scrollToTop());
      }
    },
    nextPage() {
      if (this.currentPage < this.totalPages) {
        this.currentPage++;
        this.$nextTick(() => this.scrollToTop());
      }
    }
  }
};
</script>


<style scoped></style>
