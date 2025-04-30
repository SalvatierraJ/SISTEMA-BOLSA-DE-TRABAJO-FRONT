<template>
  <div v-if="empresa" class="bg-white rounded-lg shadow-lg p-3 text-center transition transform justify-between h-full hover:scale-105 flex flex-col">
    <div class="flex-1">
      <div class="flex flex-col items-center">
        <div class="w-full h-40">
          <img :src="empresa.logo" alt="Logo de la empresa" class="w-full h-full object-cover rounded-xl">
        </div>
      </div>
      <div class="flex flex-col items-center mt-2">
        <h3 class="text-xl font-bold text-gray-800 mt-3">{{ empresa.nombre }}</h3>
      </div>
      <div class="flex flex-col items-center mt-2">
        <p class="text-gray-600">📌 Sector: {{ empresa.Id_Sector }}</p>
        <p class="text-gray-600">🎓 Pasantías Disponibles: <span class="font-semibold text-blue-600">{{ empresa.Id_Telefono }}</span></p>
      </div>
    </div>
    <div class="flex justify-center mt-auto">
      <router-link :to="'/companies/' + empresa.id" :class="['mt-4 inline-block bg-[#cf152d] text-white px-4 py-2 rounded-lg hover:bg-[#cf152d] transition', isExpired ? 'grayscale' : '']">Ver detalles</router-link>
    </div>
  </div>
  <div v-else>
    <p>Cargando datos...</p>
  </div>
</template>

<script>
import { ref, onMounted } from 'vue';
import axios from 'axios';

export default {
  name: 'BussinessCard',
  setup() {
    const empresa = ref(null);

    const fetchEmpresa = async () => {
      try {
        const response = await axios.get('http://sistema-bolsa-de-trabajo-backend.test/');
        empresa.value = response.data;
      } catch (error) {
        console.error('Error al obtener los datos:', error);
      }
    };

    onMounted(() => {
      fetchEmpresa();
    });

    return { empresa };
  }
};
</script>