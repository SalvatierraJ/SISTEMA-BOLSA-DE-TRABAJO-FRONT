<!-- src/pages/companies/C_CompanyList.vue -->
<template>
    <div class="py-8"> <!-- Aumentamos el padding vertical -->
      <div class="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6"> <!-- Cambiamos a 3 columnas -->
        <BusinessCard v-for="company in paginatedCompanies" :key="company.id" :company="company" />
      </div>
      <div class="flex justify-center mt-4">
        <button @click="prevPage" :disabled="currentPage === 1" class="px-4 py-2 mx-1 bg-gray-300 rounded">Anterior</button>
        <span class="px-4 py-2 mx-1">{{ currentPage }} / {{ totalPages }}</span>
        <button @click="nextPage" :disabled="currentPage === totalPages" class="px-4 py-2 mx-1 bg-gray-300 rounded">Siguiente</button>
      </div>
      <div class="mt-8 mb-8"></div> <!-- Agregamos un div vacío con margen superior e inferior -->
    </div>
  </template>
  
  <script>
  import BusinessCard from './C_BusinessCard.vue';
  
  export default {
    name: 'CompanyList',
    components: {
      BusinessCard
    },
    props: {
      companies: {
        type: Array,
        required: true
      }
    },
    data() {
      return {
        allCompanies: [],
        itemsPerPage: 10,
        currentPage: 1
      };
    },
    computed: {
      totalPages() {
        return Math.ceil(this.allCompanies.length / this.itemsPerPage);
      },
      paginatedCompanies() {
        const start = (this.currentPage - 1) * this.itemsPerPage;
        const end = start + this.itemsPerPage;
        return this.allCompanies.slice(start, end);
      }
    },
    mounted() {
      this.allCompanies = this.companies;
      this.loadMoreItems();
    },
    methods: {
      nextPage() {
        if (this.currentPage < this.totalPages) {
          this.currentPage++;
          this.loadMoreItems();
        }
      },
      prevPage() {
        if (this.currentPage > 1) {
          this.currentPage--;
          this.loadMoreItems();
        }
      },
      loadMoreItems() {
        const startIndex = (this.currentPage - 1) * this.itemsPerPage;
        const nextItems = this.allCompanies.slice(startIndex, startIndex + this.itemsPerPage);
        if (nextItems.length > 0) {
          this.companies = [...nextItems];
        }
      }
    }
  };
  </script>
  
  <style scoped>
  /* Estilos adicionales si los necesitas */
  .py-8 {
    padding-top: 2rem; /* Espacio superior */
    padding-bottom: 2rem; /* Espacio inferior */
  }
  .mt-8 {
    margin-top: 2rem; /* Espacio adicional en la parte superior */
  }
  .mb-8 {
    margin-bottom: 2rem; /* Espacio adicional en la parte inferior */
  }
  </style>