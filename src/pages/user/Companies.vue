<template>
  <div class="bg-gray-100 w-full min-h-screen flex flex-col items-center">
    <div class="mb-5 w-full max-w-6xl px-3">
      <SearchBar @updateFilters="handleFiltersUpdate" />
      <div class="relative">
        <div
          v-if="isLoading"
          class="absolute top-0 left-0 w-full h-full bg-gray-100 bg-opacity-50 flex justify-center items-center z-10"
        >
          <div class="animate-spin rounded-full h-16 w-16 border-t-4 border-b-4 border-[#cf152d] shadow-md"></div>
        </div>
        <div class="grid grid-cols-1 p-3 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          <BusinessCard
            v-for="company in paginatedCompanies"
            :key="company?.Id_Empresa"
            :company="company"
            class="animate-fadeIn"
          />
          <div v-if="!isLoading && paginatedCompanies.length === 0" class="col-span-full text-center py-6 text-gray-600">
            No se encontraron empresas con los filtros aplicados.
          </div>
        </div>
      </div>
      <div class="flex justify-center items-center mt-10 gap-6">
        <button
          @click="prevPage"
          :disabled="currentPage === 1 || isLoading"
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
          :disabled="currentPage === totalPages || isLoading"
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

<script setup>
import SearchBar from '@/components/user/UI/SearchBar.vue';
import BusinessCard from '@/components/user/UI/BussinessCard.vue';
import { useEmpresaStore } from '@/stores/companiesStore';
import { ref, computed, onMounted, watch, nextTick } from 'vue';

const empresaStore = useEmpresaStore();
const allCompanies = ref([]);
const itemsPerPage = ref(12);
const currentPage = ref(1);
const searchFilters = ref({
  name: '',
  sector: '',
});
const isLoading = ref(false); // Nuevo estado para controlar la carga

const filteredCompanies = computed(() => {
  const filtered = allCompanies.value.filter((company) => {
    const nameMatch = !searchFilters.value.name || 
                     company.Nombre.toLowerCase().includes(searchFilters.value.name.toLowerCase());
    
    // Nueva lógica mejorada para el filtrado por sector
    const sectorMatch = !searchFilters.value.sector || 
                      (searchFilters.value.sector === 'Todos los sectores') ||
                      empresaStore.sector.some(s => 
                        s.Nombre === searchFilters.value.sector && 
                        s.Id_Sector === company.Id_Sector
                      );
    
    return nameMatch && sectorMatch;
  });

  return filtered;
});

const totalPages = computed(() => {
  return Math.ceil(filteredCompanies.value.length / itemsPerPage.value) || 1;
});

const paginatedCompanies = computed(() => {
  const startIndex = (currentPage.value - 1) * itemsPerPage.value;
  return filteredCompanies.value.slice(startIndex, startIndex + itemsPerPage.value);
});

const scrollToTop = () => {
  window.scrollTo({ top: 0, behavior: "smooth" });
};

const prevPage = () => {
  if (currentPage.value > 1 && !isLoading.value) {
    currentPage.value--;
    nextTick(scrollToTop);
  }
};

const nextPage = () => {
  if (currentPage.value < totalPages.value && !isLoading.value) {
    currentPage.value++;
    nextTick(scrollToTop);
  }
};

const handleFiltersUpdate = (newFilters) => {
  searchFilters.value = newFilters;
  currentPage.value = 1;
};

onMounted(async () => {
  isLoading.value = true; 
  await empresaStore.fetchEmpresas();
  allCompanies.value = empresaStore.empresas;
  isLoading.value = false;
});

watch(searchFilters, async () => {
  isLoading.value = true; 
 
  await new Promise(resolve => setTimeout(resolve, 300)); 
  isLoading.value = false; 
  currentPage.value = 1;
});
</script>

<style scoped>
.animate-fadeIn {
  animation: fadeIn 0.5s ease-in-out;
}

@keyframes fadeIn {
  0% { opacity: 0; transform: translateY(10px); }
  100% { opacity: 1; transform: translateY(0); }
}
</style>