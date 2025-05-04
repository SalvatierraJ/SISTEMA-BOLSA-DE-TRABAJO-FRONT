<template>
    <section class="mx-auto px-6 py-8">
      <h3 class="text-2xl font-bold text-gray-800 mb-6 text-center"> Filtros de Búsqueda</h3>
      <div class="grid md:grid-cols-2 gap-3 bg-white p-6 rounded-lg shadow-lg">
        <div class="w-full"> <label class="block text-gray-700 font-semibold mb-2">Buscar por Nombre:</label>
          <AutoComplete
            v-model="searchName"
            :suggestions="filteredCompanyNames"
            @complete="searchCompanies"
            field="Nombre"
            optionLabel="Nombre"
            placeholder="Buscar Empresa..."
            class="w-full rounded-lg :hover:bg-gray-200 :hover:border-gray-400 in-focus:border-gray-400"
          >
            <template #item="slotProps">
              <div>{{ slotProps.item.Nombre }}</div>
            </template>
          </AutoComplete>
        </div>
        <div class="w-full"> <label class="block text-gray-700 font-semibold mb-2">Filtrar por Sector:</label>
          <select
            v-model="filters.sector"
            class="w-full p-2 border rounded-lg"
          >
            <option value="">Todos</option>
            <option v-for="sector in allSectors" :key="sector.Id_Sector" :value="sector.Nombre">
              {{ sector.Nombre }}
            </option>
          </select>
        </div>
  
        </div>
    </section>
  </template>
  
  <script setup>
  import { ref, watch, onMounted, computed } from 'vue';
  import { useEmpresaStore } from '@/stores/companiesStore';
  import AutoComplete from 'primevue/autocomplete'; // Importa AutoComplete
  
  const empresaStore = useEmpresaStore();
  const allSectors = ref([]);
  const allCompanies = ref([]); // Necesitamos todas las empresas para el autocomplete
  const searchName = ref('');
  const filteredCompanyNames = ref([]);
  const filters = ref({
    name: '', // Ya no lo usamos directamente para el input
    sector: '',
    // quantity: null
  });
  
  onMounted(async () => {
    await empresaStore.fetchSector();
    allSectors.value = empresaStore.sector;
    await empresaStore.fetchEmpresas(); // Carga todas las empresas
    allCompanies.value = empresaStore.empresas;
  });
  
  const emit = defineEmits(['updateFilters']);
  
  const searchCompanies = (event) => {
    filteredCompanyNames.value = allCompanies.value.filter((company) =>
      company.Nombre.toLowerCase().includes(event.query.toLowerCase())
    );
  };
  
  watch(searchName, (newName) => {
    filters.value.name = newName; // Actualiza el filtro con el nombre seleccionado
    emit('updateFilters', filters.value);
  });
  
  watch(filters.sector, (newSector) => {
    emit('updateFilters', filters.value);
  });
  </script>
  
  <style scoped>
:deep(.p-autocomplete-input) {
  width: 100%; /* Intenta con esto primero */
}
</style>