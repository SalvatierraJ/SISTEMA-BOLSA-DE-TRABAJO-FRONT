<template>
  <div>
    <div class="bg-gray-100 w-full min-h-screen flex flex-col items-center">
      <HeroSection
        title="Pasantías Disponibles"
        description="Explora las oportunidades de pasantías con empresas líderes."
        bannerImage="/banners/pasantia-principal.jpg"
        variant="normal"
      />
      <div class="mb-5 w-full max-w-6xl px-4">
        <div class="mb-6 flex justify-between">
          <div class="flex space-x-5 mt-5 md:mx-3">
            <select
              v-model="selectedSector"
              class="sector-filter w-64 p-2 border border-gray-300 rounded-lg :hover:bg-gray-200 :hover:border-gray-400 in-focus:border-gray-400"
            >
              <option value="">Todos los Sectores</option>
              <option
                v-for="sector in allSectors"
                :key="sector.Id_Sector"
                :value="sector.Nombre"
              >
                {{ sector.Nombre }}
              </option>
            </select>
            <AutoComplete
              v-model="selectedCompany"
              :suggestions="filteredCompanies"
              @complete="searchCompanies"
              field="Nombre"
              optionLabel="Nombre"
              placeholder="Buscar Empresa..."
              class="w-64 rounded-lg :hover:bg-gray-200 :hover:border-gray-400 in-focus:border-gray-400"
            >
              <template #item="slotProps">
                <div>{{ slotProps.item.Nombre }}</div>
              </template>
            </AutoComplete>
          </div>
        </div>
        <div class="relative">
          <div
            v-if="isLoading"
            class="absolute top-0 left-0 w-full h-full bg-gray-100 bg-opacity-50 flex justify-center items-center z-10"
          >
            <div
              class="animate-spin rounded-full h-16 w-16 border-t-4 border-b-4 border-[#cf152d] shadow-md"
            ></div>
          </div>
          <p class="text-left mb-4 mt-4 px-4 text-lg font-normal">
            Existen {{ filteredInternships.length }} pasantías disponibles:
          </p>
          <div class="grid md:grid-cols-3 gap-8 p-4 overflow-hidden">
            <JobsCard
              v-for="internship in paginatedInternships"
              :key="internship.Id_Trabajo"
              :job="internship"
              class="animate-fadeIn"
            />
            <div
              v-if="!isLoading && paginatedInternships.length === 0"
              class="col-span-full text-center py-6 text-gray-600"
            >
              No se encontraron pasantías con los filtros aplicados.
            </div>
          </div>
        </div>

        <div class="flex justify-center items-center mt-10 gap-6">
          <button
            @click="prevPage"
            :disabled="currentPage === 1 || isLoading"
            class="flex items-center gap-2 px-6 py-2 bg-[#cf152d] text-white rounded-full shadow-md hover:bg-[#cf152d] transition disabled:bg-gray-300 disabled:cursor-not-allowed disabled:shadow-none"
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              class="h-5 w-5"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path
                stroke-linecap="round"
                stroke-linejoin="round"
                stroke-width="2"
                d="M15 19l-7-7 7-7"
              />
            </svg>
            Anterior
          </button>

          <div
            class="bg-white px-6 py-2 rounded-full shadow-inner text-gray-700 font-semibold text-base"
          >
            Página {{ currentPage }} de {{ totalPages }}
          </div>

          <button
            @click="nextPage"
            :disabled="currentPage === totalPages || isLoading"
            class="flex items-center gap-2 px-6 py-2 bg-[#cf152d] text-white rounded-full shadow-md hover:bg-[#cf152d] transition disabled:bg-gray-300 disabled:cursor-not-allowed disabled:shadow-none"
          >
            Siguiente
            <svg
              xmlns="http://www.w3.org/2000/svg"
              class="h-5 w-5"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path
                stroke-linecap="round"
                stroke-linejoin="round"
                stroke-width="2"
                d="M9 5l7 7-7 7"
              />
            </svg>
          </button>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import HeroSection from "@/components/user/UI/HeroSection.vue";
import JobsCard from "@/components/user/UI/JobsCard.vue";
import useJobStore from "@/stores/jobsStore";
import { ref, computed, onMounted, watch } from "vue";
import { useEmpresaStore } from "@/stores/companiesStore";
import AutoComplete from "primevue/autocomplete";

const jobStore = useJobStore();
const empresaStore = useEmpresaStore();
const allInternships = ref([]);
const filteredCompanies = ref([]);
const selectedCompany = ref(null);
const allSectors = ref([]);
const selectedSector = ref("");
const itemsPerPage = ref(10);
const currentPage = ref(1);
const categoria = ref("");
const isLoading = ref(false);

const filteredInternships = computed(() => {
  return allInternships.value.filter((internship) => {
    const companyMatch =
      !selectedCompany.value ||
      internship.empresa?.Nombre.toLowerCase().includes(
        selectedCompany.value.Nombre.toLowerCase()
      );
      const sectorMatch =
      !selectedSector.value ||
      allSectors.value.find(s => s.Id_Sector === internship.empresa?.Id_Sector)?.Nombre === selectedSector.value;
    return companyMatch && sectorMatch;
  });
});

const totalPages = computed(() =>
  Math.ceil(filteredInternships.value.length / itemsPerPage.value)
);
const paginatedInternships = computed(() => {
  const startIndex = (currentPage.value - 1) * itemsPerPage.value;
  return filteredInternships.value.slice(
    startIndex,
    startIndex + itemsPerPage.value
  );
});

onMounted(async () => {
  isLoading.value = true;
  await jobStore.getPasantias();
  allInternships.value = jobStore.pasantias;
  console.log('Datos de pasantías:', allInternships.value); // <-- Agregar esto
  isLoading.value = false;
  await empresaStore.fetchEmpresas();
  await empresaStore.fetchSector();
  allSectors.value = empresaStore.sector;
  isLoading.value = false;
});

const scrollToTop = () => {
  window.scrollTo({ top: 0, behavior: "smooth" });
};

const prevPage = () => {
  if (currentPage.value > 1 && !isLoading.value) {
    currentPage.value--;
    scrollToTop();
  }
};

const nextPage = () => {
  if (currentPage.value < totalPages.value && !isLoading.value) {
    currentPage.value++;
    scrollToTop();
  }
};

const searchCompanies = (event) => {
  filteredCompanies.value = empresaStore.empresas.filter((company) =>
    company.Nombre.toLowerCase().includes(event.query.toLowerCase())
  );
  selectedCompany.value = event.query ? { Nombre: event.query } : null;
};

watch([categoria, selectedCompany, selectedSector], () => {
  currentPage.value = 1;
});
</script>

<style scoped>
select.sector-filter {
  -webkit-appearance: none;
  -moz-appearance: none;
  appearance: none;
  background-color: white;
  background-image: url("data:image/svg+xml;charset=UTF-8,%3csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='currentColor' stroke-width='2' stroke-linecap='round' stroke-linejoin='round'%3e%3cpolyline points='6 9 12 15 18 9'%3e%3c/polyline%3e%3c/svg%3e");
  background-repeat: no-repeat;
  background-position: right 0.75rem center;
  background-size: 16px 12px;
  padding-right: 2.5rem !important; /* Ajusta según sea necesario */
}
.animate-fadeIn {
  animation: fadeIn 0.5s ease-in-out;
}

@keyframes fadeIn {
  0% {
    opacity: 0;
    transform: translateY(10px);
  }
  100% {
    opacity: 1;
    transform: translateY(0);
  }
}
</style>
