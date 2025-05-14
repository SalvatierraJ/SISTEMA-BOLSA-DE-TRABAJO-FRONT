<template>
  <div class="mb-4">
    <div class="flex items-center">
      <div class="w-1/4 font-semibold text-gray-700">Pasantía</div>
      <div class="w-1/4 font-semibold text-gray-700">Empresa</div>
      <div class="w-1/4 font-semibold text-gray-700 text-center">Fecha Postulación</div>
      <div class="w-1/4 font-semibold text-gray-700 text-right">Estado</div>
    </div>
    <hr class="my-2 border-gray-300">
  </div>
  <div class="space-y-2">
    <div v-for="postulacion in postulacionData" :key="postulacion.Id_Postulacion"
      class="bg-white rounded-md shadow-sm hover:shadow-md transition duration-300">
      <div class="p-3 flex items-center">
        <div class="w-1/4 flex items-center">
          <div class="w-6 h-6 rounded-full bg-indigo-100 flex items-center justify-center text-indigo-700 mr-2">
            <i class="pi pi-briefcase text-xs"></i>
          </div>
          <h3 class="font-semibold text-gray-800 text-sm">{{ postulacion.trabajo?.Titulo }}</h3>
        </div>
        <div class="w-1/4 text-sm text-gray-600">
          <i class="pi pi-building text-xs mr-1 text-gray-500"></i>
          {{ postulacion.trabajo?.empresa?.Nombre }}
        </div>
        <div class="w-1/4 text-sm text-gray-600 text-center">
          <i class="pi pi-calendar text-xs mr-1 text-gray-500"></i>
          {{ formatDate(postulacion.Fecha_Postulacion) }}
        </div>
        <div class="w-1/4 text-right">
          <span class="rounded-full px-2 py-1 text-xs font-semibold inline-block"
            :class="estadoTextColorClass(postulacion.Estado)"
            :style="{ backgroundColor: estadoBackgroundColor(postulacion.Estado) }">
            {{ postulacion.Estado }}
          </span>
        </div>
      </div>
    </div>
    <div v-if="postulacion.length === 0" class="text-center text-gray-500 py-6">
      <i class="pi pi-inbox text-3xl mb-2"></i>
      <p>No tienes postulaciones actualmente.</p>
    </div>
  </div>
</template>

<script setup>
import 'primeicons/primeicons.css';
import { usePostulacionesStore } from '@/stores/postulacionesStore';
import { onMounted, ref } from 'vue';

const postulacion = usePostulacionesStore();
const postulacionData = ref([]);
onMounted(async () => {
  await postulacion.obtenerPostulaciones();
  postulacionData.value = postulacion.postulaciones;
  console.log('Postulaciones:', postulacionData.value);
});

const formatDate = (dateString) => {
  if (!dateString) return '';
  const date = new Date(dateString);
  const options = { year: 'numeric', month: 'short', day: 'numeric' };
  return date.toLocaleDateString('es-BO', options);
};

const estadoTextColorClass = (estado) => {
  switch (estado) {
    case 'Aprobado': return 'text-green-600';
    case 'Pendiente': return 'text-yellow-600';
    case 'Rechazado': return 'text-red-600';
    default: return 'text-gray-600';
  }
};

const estadoBackgroundColor = (estado) => {
  switch (estado) {
    case 'Aprobado': return '#e6ffe6'; // Light green
    case 'Pendiente': return '#fffacd'; // Light yellow
    case 'Rechazado': return '#ffe0e0'; // Light red
    default: return '#f0f0f0'; // Light gray
  }
};
</script>

<style scoped>
.space-y-2 > * + * {
  margin-top: 0.5rem;
}
</style>