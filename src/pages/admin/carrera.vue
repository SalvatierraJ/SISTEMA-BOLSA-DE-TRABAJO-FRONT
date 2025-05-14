<script setup>
import { onMounted, ref } from 'vue';
import { useToast } from 'primevue/usetoast';
import { useCarreraStore } from '@/stores/carreraStore.js';

const toast = useToast();
const carreraStore = useCarreraStore();
const carreraDialog = ref(false);
const deleteCarreraDialog = ref(false);
const carrera = ref({});
const submitted = ref(false);
const loading = ref(false);
const isEditMode = ref(false);

onMounted(() => {
  carreraStore.fetchCarreras();
});

function openNew() {
  carrera.value = { Nombre: '' };
  isEditMode.value = false;
  submitted.value = false;
  carreraDialog.value = true;
}

function editCarrera(c) {
  carrera.value = { ...c };
  isEditMode.value = true;
  carreraDialog.value = true;
}

function hideDialog() {
  carreraDialog.value = false;
  submitted.value = false;
}

function confirmDeleteCarrera(c) {
  carrera.value = c;
  deleteCarreraDialog.value = true;
}

async function saveCarrera() {
  submitted.value = true;
  loading.value = true;

  if (carrera.value.Nombre?.trim()) {
    try {
      if (isEditMode.value) {
        await carreraStore.updateCarrera(carrera.value.Id_Carrera, carrera.value);
        toast.add({ severity: 'success', summary: 'Actualizado', detail: 'Carrera actualizada correctamente', life: 3000 });
      } else {
        await carreraStore.addCarrera(carrera.value);
        toast.add({ severity: 'success', summary: 'Registrado', detail: 'Carrera registrada correctamente', life: 3000 });
      }
      carreraStore.fetchCarreras();
      carreraDialog.value = false;
      carrera.value = {};
      isEditMode.value = false;
    } catch (error) {
      console.error('Error al guardar carrera:', error);
      toast.add({ severity: 'error', summary: 'Error', detail: 'No se pudo guardar la carrera', life: 3000 });
    } finally {
      loading.value = false;
    }
  } else {
    loading.value = false;
  }
}

async function deleteCarrera() {
  loading.value = true;
  try {
    await carreraStore.deleteCarrera(carrera.value.Id_Carrera);
    carreraStore.fetchCarreras();
    deleteCarreraDialog.value = false;
    carrera.value = {};
    toast.add({ severity: 'success', summary: 'Correcto', detail: 'Carrera eliminada correctamente', life: 3000 });
  } catch (error) {
    console.error('Error al eliminar carrera:', error);
    toast.add({ severity: 'error', summary: 'Error', detail: 'No se pudo eliminar la carrera', life: 3000 });
  } finally {
    loading.value = false;
  }
}
</script>

<template>
  <div class="card">
    <Toolbar class="mb-4">
      <template #start>
        <Button label="Nueva Carrera" icon="pi pi-plus" @click="openNew" class="p-button-success mr-2" />
      </template>
    </Toolbar>

    <DataTable :value="carreraStore.carreras" dataKey="Id_Carrera" :paginator="true" :rows="10"
      currentPageReportTemplate="Mostrando {first} a {last} de {totalRecords} carreras"
      paginatorTemplate="FirstPageLink PrevPageLink PageLinks NextPageLink LastPageLink CurrentPageReport RowsPerPageDropdown"
      :rowsPerPageOptions="[5, 10, 25]" class="p-datatable-sm">
      <template #header>
        <div class="flex justify-between items-center">
          <h4 class="m-0 text-xl font-semibold text-gray-700">Gestión de Carreras</h4>
          <span class="text-sm text-gray-500">
            Total: {{ carreraStore.carreras.length }} carreras
          </span>
        </div>
      </template>

      <Column field="Id_Carrera" header="ID" sortable style="width: 80px">
        <template #body="slotProps">
          <span class="font-semibold text-gray-600">#{{ slotProps.data.Id_Carrera }}</span>
        </template>
      </Column>

      <Column field="Nombre" header="Nombre" sortable>
        <template #body="slotProps">
          <div class="flex items-center">
            <i class="pi pi-graduation-cap text-blue-500 mr-2" />
            <span class="font-medium">{{ slotProps.data.Nombre }}</span>
          </div>
        </template>
      </Column>

      <Column header="Acciones" style="width: 120px">
        <template #body="slotProps">
          <div class="flex gap-2">
            <Button icon="pi pi-pencil" @click="editCarrera(slotProps.data)"
              class="p-button-rounded p-button-text p-button-primary" v-tooltip.top="'Editar carrera'" />
            <Button icon="pi pi-trash" @click="confirmDeleteCarrera(slotProps.data)"
              class="p-button-rounded p-button-text p-button-danger" v-tooltip.top="'Eliminar carrera'" />
          </div>
        </template>
      </Column>
    </DataTable>

    <!-- Diálogo Crear / Editar -->
    <Dialog v-model:visible="carreraDialog" :header="isEditMode ? 'Editar Carrera' : 'Nueva Carrera'" :modal="true"
      :style="{ width: '450px' }" :closable="!loading" class="p-dialog-sm">
      <div class="grid grid-cols-1 gap-4">
        <div class="bg-gray-50 p-4 rounded-lg">
          <div>
            <label class="block text-sm font-medium text-gray-700 mb-1">Nombre de la Carrera</label>
            <InputText v-model="carrera.Nombre" class="w-full"
              :class="{ 'p-invalid': submitted && !carrera.Nombre }" placeholder="Ingrese el nombre de la carrera" />
            <small v-if="submitted && !carrera.Nombre" class="text-red-500">Nombre requerido</small>
          </div>
        </div>
      </div>

      <template #footer>
        <div class="flex justify-end gap-2">
          <Button label="Cancelar" icon="pi pi-times" text @click="hideDialog" :disabled="loading"
            class="p-button-text" />
          <Button label="Guardar" icon="pi pi-check" @click="saveCarrera" :loading="loading"
            class="p-button-success" />
        </div>
      </template>
    </Dialog>

    <!-- Diálogo Confirmar Eliminación -->
    <Dialog v-model:visible="deleteCarreraDialog" header="Confirmar Eliminación" :modal="true"
      :style="{ width: '400px' }" :closable="!loading">
      <div class="flex flex-col items-center gap-4">
        <i class="pi pi-exclamation-triangle text-4xl text-red-500" />
        <span class="text-center">
          ¿Estás seguro de eliminar la carrera <b class="text-red-500">{{ carrera.Nombre }}</b>?
          <br />
          <small class="text-gray-500">Esta acción no se puede deshacer.</small>
        </span>
      </div>
      <template #footer>
        <div class="flex justify-end gap-2">
          <Button label="No" icon="pi pi-times" text @click="deleteCarreraDialog = false" :disabled="loading"
            class="p-button-text" />
          <Button label="Sí, eliminar" icon="pi pi-trash" @click="deleteCarrera" :loading="loading"
            class="p-button-danger" />
        </div>
      </template>
    </Dialog>
  </div>
</template>
