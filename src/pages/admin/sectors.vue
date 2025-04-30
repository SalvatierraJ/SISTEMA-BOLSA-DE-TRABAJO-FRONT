<script setup>
import { onMounted, ref } from 'vue';
import { useToast } from 'primevue/usetoast';
import { useSectorStore } from '@/stores/sectorStore';

const toast = useToast();
const sectors = useSectorStore();
const sectorDialog = ref(false);
const deleteSectorDialog = ref(false);
const sector = ref({});
const submitted = ref(false);
const loading = ref(false);
const isEditMode = ref(false);

onMounted(() => {
    sectors.fetchSectors();
});

function openNew() {
    sector.value = {
        Nombre: ''
    };
    isEditMode.value = false;
    submitted.value = false;
    sectorDialog.value = true;
}

function editSector(sect) {
    sector.value = { ...sect };
    isEditMode.value = true;
    sectorDialog.value = true;
}

function hideDialog() {
    sectorDialog.value = false;
    submitted.value = false;
}

function confirmDeleteSector(sect) {
    sector.value = sect;
    deleteSectorDialog.value = true;
}

async function saveSector() {
    submitted.value = true;
    loading.value = true;

    if (sector.value.Nombre?.trim()) {
        try {
            if (isEditMode.value) {
                await sectors.updateSector(sector.value.Id_Sector, sector.value);
                sectors.fetchSectors();
                toast.add({ severity: 'success', summary: 'Actualizado', detail: 'Sector actualizado correctamente', life: 3000 });
            } else {
                await sectors.addSector(sector.value);
                sectors.fetchSectors();
                toast.add({ severity: 'success', summary: 'Registrado', detail: 'Sector registrado correctamente', life: 3000 });
            }

            sectorDialog.value = false;
            sector.value = {};
            isEditMode.value = false;
        } catch (error) {
            console.error('Error al guardar sector:', error);
            toast.add({ severity: 'error', summary: 'Error', detail: 'No se pudo guardar el sector', life: 3000 });
        } finally {
            loading.value = false;
        }
    } else {
        loading.value = false;
    }
}

async function deleteSector() {
    loading.value = true;
    try {
        await sectors.deleteSector(sector.value.Id_Sector);
        sectors.fetchSectors();
        deleteSectorDialog.value = false;
        sector.value = {};
        toast.add({ severity: 'success', summary: 'Correcto', detail: 'Sector eliminado correctamente', life: 3000 });
    } catch (error) {
        console.error('Error al eliminar sector:', error);
        toast.add({ severity: 'error', summary: 'Error', detail: 'No se pudo eliminar el sector', life: 3000 });
    } finally {
        loading.value = false;
    }
}
</script>

<template>
    <div class="card">
        <Toolbar class="mb-4">
            <template #start>
                <Button label="Nuevo Sector" icon="pi pi-plus" @click="openNew" class="p-button-success mr-2" />
            </template>
            <template #end>
                <span class="p-input-icon-left">
                    <i class="pi pi-search" />
                    <InputText placeholder="Buscar sector..." class="w-64" />
                </span>
            </template>
        </Toolbar>

        <DataTable :value="sectors.sectors" dataKey="Id_Sector" :paginator="true" :rows="10"
            currentPageReportTemplate="Mostrando {first} a {last} de {totalRecords} sectores"
            paginatorTemplate="FirstPageLink PrevPageLink PageLinks NextPageLink LastPageLink CurrentPageReport RowsPerPageDropdown"
            :rowsPerPageOptions="[5, 10, 25]"
            class="p-datatable-sm">
            <template #header>
                <div class="flex justify-between items-center">
                    <h4 class="m-0 text-xl font-semibold text-gray-700">Gestión de Sectores</h4>
                    <span class="text-sm text-gray-500">
                        Total: {{ sectors.sectors.length }} sectores
                    </span>
                </div>
            </template>

            <Column field="Id_Sector" header="ID" sortable style="width: 80px">
                <template #body="slotProps">
                    <span class="font-semibold text-gray-600">#{{ slotProps.data.Id_Sector }}</span>
                </template>
            </Column>
            
            <Column field="Nombre" header="Nombre" sortable>
                <template #body="slotProps">
                    <div class="flex items-center">
                        <i class="pi pi-folder text-blue-500 mr-2" />
                        <span class="font-medium">{{ slotProps.data.Nombre }}</span>
                    </div>
                </template>
            </Column>

            <Column header="Acciones" style="width: 120px">
                <template #body="slotProps">
                    <div class="flex gap-2">
                        <Button icon="pi pi-pencil" 
                                @click="editSector(slotProps.data)" 
                                class="p-button-rounded p-button-text p-button-primary" 
                                v-tooltip.top="'Editar sector'" />
                        <Button icon="pi pi-trash" 
                                @click="confirmDeleteSector(slotProps.data)" 
                                class="p-button-rounded p-button-text p-button-danger" 
                                v-tooltip.top="'Eliminar sector'" />
                    </div>
                </template>
            </Column>
        </DataTable>

        <!-- Diálogo Crear / Editar -->
        <Dialog v-model:visible="sectorDialog" :header="isEditMode ? 'Editar Sector' : 'Nuevo Sector'" :modal="true"
            :style="{ width: '450px' }" :closable="!loading" class="p-dialog-sm">
            <div class="grid grid-cols-1 gap-4">
                <div class="bg-gray-50 p-4 rounded-lg">
                    <div>
                        <label class="block text-sm font-medium text-gray-700 mb-1">Nombre del Sector</label>
                        <InputText v-model="sector.Nombre" 
                                  class="w-full" 
                                  :class="{ 'p-invalid': submitted && !sector.Nombre }"
                                  placeholder="Ingrese el nombre del sector" />
                        <small v-if="submitted && !sector.Nombre" class="text-red-500">Nombre requerido</small>
                    </div>
                </div>
            </div>

            <template #footer>
                <div class="flex justify-end gap-2">
                    <Button label="Cancelar" 
                            icon="pi pi-times" 
                            text 
                            @click="hideDialog" 
                            :disabled="loading" 
                            class="p-button-text" />
                    <Button label="Guardar" 
                            icon="pi pi-check" 
                            @click="saveSector" 
                            :loading="loading"
                            class="p-button-success" />
                </div>
            </template>
        </Dialog>

        <!-- Diálogo Confirmar Eliminación -->
        <Dialog v-model:visible="deleteSectorDialog" header="Confirmar Eliminación" :modal="true" 
            :style="{ width: '400px' }" :closable="!loading">
            <div class="flex flex-col items-center gap-4">
                <i class="pi pi-exclamation-triangle text-4xl text-red-500" />
                <span class="text-center">
                    ¿Estás seguro de eliminar el sector <b class="text-red-500">{{ sector.Nombre }}</b>?
                    <br>
                    <small class="text-gray-500">Esta acción no se puede deshacer.</small>
                </span>
            </div>
            <template #footer>
                <div class="flex justify-end gap-2">
                    <Button label="No" 
                            icon="pi pi-times" 
                            text 
                            @click="deleteSectorDialog = false" 
                            :disabled="loading" 
                            class="p-button-text" />
                    <Button label="Sí, eliminar" 
                            icon="pi pi-trash" 
                            @click="deleteSector" 
                            :loading="loading"
                            class="p-button-danger" />
                </div>
            </template>
        </Dialog>
    </div>
</template> 