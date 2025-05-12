<template>
  <div
    v-if="company"
    class="bg-white rounded-lg shadow-lg p-3 text-center transition transform justify-between h-full hover:scale-105 flex flex-col"
  >
    <div class="flex-1">
      <div class="flex flex-col items-center">
        <div class="w-full h-40">
          <img
            :src="company.usuario?.multimedia?.length > 0 ? company.usuario.multimedia[0].Nombre : '/default-logo.jpg'"
            alt="Logo de la empresa"
            class="w-full h-full object-cover rounded-xl"
          />
        </div>
      </div>
      <div class="flex flex-col items-center mt-2">
        <h3 class="text-xl font-bold text-gray-800 mt-3">{{ company.Nombre }}</h3>
      </div>
      <div class="flex flex-col items-center mt-2">
        <p class="text-gray-600"><i class="pi pi-building" style="font-size: 1rem; color: #cf152d;"></i> Sector: {{ company.sector.Nombre }}</p>
      </div>
    </div>
    <div class="flex justify-center mt-auto">
      <router-link
        :to="'/companies/' + company.Id_Empresa"
        class="mt-4 inline-block bg-[#cf152d] text-white px-4 py-2 rounded-lg hover:bg-[#cf152d] transition"
      >
        Ver detalles
      </router-link>
    </div>
  </div>
</template>

<script>
export default {
  name: 'BussinessCard',
  props: {
    company: {
      type: Object,
      required: true
    }
  }
};
</script>
