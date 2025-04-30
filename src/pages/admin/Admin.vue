<!-- src/pages/admin/Admin.vue -->
<!-- Pagina admin -->
<script setup>
import { onMounted, ref } from 'vue';
import { useToast } from 'primevue/usetoast';
import StatsWidget from '@/components/admin/UI/StatsWidget.vue';
import Chart from 'primevue/chart';
import 'chart.js/auto';

const toast = useToast();
const loading = ref(false);
const postulaciones = ref([]);
const chartData = ref({
    labels: [],
    datasets: [{
        data: [],
        backgroundColor: [
            '#FF6384',
            '#36A2EB',
            '#FFCE56',
            '#4BC0C0',
            '#9966FF',
            '#FF9F40'
        ]
    }]
});

const chartOptions = ref({
    plugins: {
        legend: {
            position: 'bottom'
        }
    }
});

onMounted(async () => {
    //await fetchPostulaciones();
    //await fetchSectorStats();
});

async function fetchPostulaciones() {
    /*loading.value = true;
    try {
        const response = await fetch('http://sistema-bolsa-de-trabajo-backend.test/api/postulaciones/recientes');
        postulaciones.value = await response.json();
    } catch (error) {
        console.error('Error fetching postulaciones:', error);
        toast.add({ severity: 'error', summary: 'Error', detail: 'No se pudieron cargar las postulaciones', life: 3000 });
    } finally {
        loading.value = false;
    }*/
}

async function fetchSectorStats() {
    /*try {
        const response = await fetch('http://sistema-bolsa-de-trabajo-backend.test/api/postulaciones/sectores');
        const data = await response.json();
        
        chartData.value.labels = data.map(item => item.sector);
        chartData.value.datasets[0].data = data.map(item => item.total);
    } catch (error) {
        console.error('Error fetching sector stats:', error);
        toast.add({ severity: 'error', summary: 'Error', detail: 'No se pudieron cargar las estadísticas', life: 3000 });
    }*/
}

function formatDate(dateString) {
    if (!dateString) return 'N/A';
    const date = new Date(dateString);
    return date.toLocaleDateString('es-ES', {
        year: 'numeric',
        month: 'long',
        day: 'numeric',
        hour: '2-digit',
        minute: '2-digit'
    });
}
</script>

<template>
  <div class="grid grid-cols-12 gap-8">
    <StatsWidget />

    <!-- Gráfico de Sectores -->
    <div class="col-span-12 lg:col-span-6">
      <div class="card">
        <h3 class="text-xl font-bold mb-4">Postulaciones por Sector</h3>
        <Chart type="pie" :data="chartData" :options="chartOptions" class="w-full" />
      </div>
    </div>

    <!-- Tabla de Postulaciones Recientes -->
    <div class="col-span-12 lg:col-span-6">
      <div class="card">
        <h3 class="text-xl font-bold mb-4">Postulaciones Recientes</h3>
        <DataTable :value="postulaciones" 
                  :loading="loading"
                  :paginator="true" 
                  :rows="5"
                  class="p-datatable-sm">
          <Column field="fecha_postulacion" header="Fecha" sortable>
            <template #body="slotProps">
              {{ formatDate(slotProps.data.fecha_postulacion) }}
            </template>
          </Column>
          <Column field="nombre_estudiante" header="Estudiante" sortable />
          <Column field="nombre_empresa" header="Empresa" sortable />
          <Column field="sector" header="Sector" sortable />
          <Column field="estado" header="Estado" sortable>
            <template #body="slotProps">
              <Tag :value="slotProps.data.estado" 
                   :severity="slotProps.data.estado === 'Aprobado' ? 'success' : 
                            slotProps.data.estado === 'Pendiente' ? 'warning' : 'danger'" />
            </template>
          </Column>
        </DataTable>
      </div>
    </div>
  </div>
</template>

<style scoped>

</style>