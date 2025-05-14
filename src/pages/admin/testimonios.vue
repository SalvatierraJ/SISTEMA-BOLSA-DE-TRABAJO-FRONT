<script setup>
import { onMounted, ref } from 'vue';
import { useToast } from 'primevue/usetoast';
import { useTestimonioStore } from '@/stores/testimoniosStore';

const toast = useToast();
const testimoniosStore = useTestimonioStore();
const testimonios = ref([]);
const loading = ref(false);

onMounted(async () => {
  loading.value = true;
  try {
    await testimoniosStore.fetchTestimonios();
    testimonios.value = [...testimoniosStore.testimonio].sort((a, b) => new Date(b.created_at) - new Date(a.created_at));
  } catch (error) {
    console.error('Error al cargar testimonios:', error);
    toast.add({ severity: 'error', summary: 'Error', detail: 'No se pudieron cargar los testimonios', life: 3000 });
  } finally {
    loading.value = false;
  }
});

async function cambiarEstado(id) {
  loading.value = true;
  try {
    const result = await testimoniosStore.changeState(id);
    toast.add({ severity: 'success', summary: 'Estado actualizado', detail: result.mensaje, life: 3000 });
    await testimoniosStore.fetchTestimonios();
    testimonios.value = [...testimoniosStore.testimonio].sort((a, b) => new Date(b.created_at) - new Date(a.created_at));
  } catch (error) {
    console.error('Error al cambiar estado:', error);
    toast.add({ severity: 'error', summary: 'Error', detail: 'No se pudo actualizar el estado del testimonio', life: 3000 });
  } finally {
    loading.value = false;
  }
}
</script>

<template>
  <div class="card">
    <DataTable
      :value="testimonios"
      dataKey="Id_Testimonio"
      :paginator="true"
      :rows="10"
      :loading="loading"
      currentPageReportTemplate="Mostrando {first} a {last} de {totalRecords} testimonios"
      paginatorTemplate="FirstPageLink PrevPageLink PageLinks NextPageLink LastPageLink CurrentPageReport RowsPerPageDropdown"
      :rowsPerPageOptions="[5, 10, 25]"
      class="p-datatable-sm"
    >
      <template #header>
        <div class="flex justify-between items-center">
          <h4 class="m-0 text-xl font-semibold text-gray-700">Gestión de Testimonios</h4>
          <span class="text-sm text-gray-500">
            Total: {{ testimonios.length }} testimonios
          </span>
        </div>
      </template>

      <Column field="Id_Testimonio" header="ID" sortable style="width: 80px">
        <template #body="slotProps">
          <span class="font-semibold text-gray-600">#{{ slotProps.data.Id_Testimonio }}</span>
        </template>
      </Column>

      <Column field="titulo" header="Título" sortable>
        <template #body="slotProps">
          <span class="font-medium text-gray-800">{{ slotProps.data.Titulo }}</span>
        </template>
      </Column>

      <Column field="comentario" header="Comentario">
        <template #body="slotProps">
          <p class="text-gray-600 line-clamp-3">{{ slotProps.data.Comentario }}</p>
        </template>
      </Column>

      <Column field="Estado" header="Estado" sortable style="width: 120px">
        <template #body="slotProps">
          <span :class="slotProps.data.Estado === 'Activo' ? 'text-green-600' : 'text-red-600'">
            {{ slotProps.data.Estado }}
          </span>
        </template>
      </Column>

      <Column header="Acciones" style="width: 140px">
        <template #body="slotProps">
          <Button
            :label="slotProps.data.Estado === 'Activo' ? 'Inactivar' : 'Activar'"
            :icon="slotProps.data.Estado === 'Activo' ? 'pi pi-eye-slash' : 'pi pi-eye'"
            class="p-button-sm"
            :class="slotProps.data.Estado === 'Activo' ? 'p-button-danger' : 'p-button-success'"
            @click="cambiarEstado(slotProps.data.Id_Testimonio)"
          />
        </template>
      </Column>
    </DataTable>
  </div>
</template>

<style scoped>
.line-clamp-3 {
  display: -webkit-box;
  -webkit-line-clamp: 3;
  -webkit-box-orient: vertical;
  overflow: hidden;
}
</style>
