<script setup>
import { onMounted, ref } from 'vue';
import { useToast } from 'primevue/usetoast';
import { useRoleStore } from '@/stores/RolStore.js';
import TabView from 'primevue/tabview';
import TabPanel from 'primevue/tabpanel';

const toast = useToast();
const roleStore = useRoleStore();

const roleDialog = ref(false);
const deleteRoleDialog = ref(false);
const rol = ref({});
const submitted = ref(false);
const loading = ref(false);
const isEditMode = ref(false);

onMounted(() => {
    roleStore.fetchRoles();
});

function openNew() {
    rol.value = { Nombre: '' };
    isEditMode.value = false;
    submitted.value = false;
    roleDialog.value = true;
}

function editRole(r) {
    rol.value = { ...r };
    isEditMode.value = true;
    roleDialog.value = true;
}

function hideDialog() {
    roleDialog.value = false;
    submitted.value = false;
}

function confirmDeleteRole(r) {
    rol.value = r;
    deleteRoleDialog.value = true;
}

async function saveRole() {
    submitted.value = true;
    loading.value = true;

    if (rol.value.Nombre?.trim()) {
        try {
            if (isEditMode.value) {
                const formData = new FormData();
                formData.append("_method", "PUT");
                formData.append("Nombre",rol.value.Nombre);
                await roleStore.updateRole(rol.value.Id_Rol, formData);
                toast.add({ severity: 'success', summary: 'Actualizado', detail: 'Rol actualizado correctamente', life: 3000 });
            } else {
                await roleStore.createRole(rol.value);
                toast.add({ severity: 'success', summary: 'Registrado', detail: 'Rol registrado correctamente', life: 3000 });
            }
            await roleStore.fetchRoles();
            roleDialog.value = false;
            rol.value = {};
            isEditMode.value = false;
        } catch (error) {
            console.error('Error al guardar rol:', error);
            toast.add({ severity: 'error', summary: 'Error', detail: 'No se pudo guardar el rol', life: 3000 });
        } finally {
            loading.value = false;
        }
    } else {
        loading.value = false;
    }
}

async function deleteRole() {
    loading.value = true;
    try {
        await roleStore.deleteRole(rol.value.Id_Rol);
        await roleStore.fetchRoles();
        deleteRoleDialog.value = false;
        rol.value = {};
        toast.add({ severity: 'success', summary: 'Correcto', detail: 'Rol eliminado correctamente', life: 3000 });
    } catch (error) {
        console.error('Error al eliminar rol:', error);
        toast.add({ severity: 'error', summary: 'Error', detail: 'No se pudo eliminar el rol', life: 3000 });
    } finally {
        loading.value = false;
    }
}
</script>

<template>
    <TabView>
        <!-- PESTAÑA ESTUDIANTES -->
        <TabPanel header="Gestión de Usuarios">
            <!-- Aquí puedes insertar tu vista de estudiantes -->
        </TabPanel>

        <!-- PESTAÑA ROLES -->
        <TabPanel header="Gestión de Roles">
            <div class="card">
                <Toolbar class="mb-4">
                    <template #start>
                        <Button label="Nuevo Rol" icon="pi pi-plus" @click="openNew" class="p-button-success mr-2" />
                    </template>
                </Toolbar>
                <DataTable :value="roleStore.Roles" dataKey="Id_Rol" :paginator="true" :rows="10">
                    <Column field="Id_Rol" header="ID" style="width: 100px" />
                    <Column field="Nombre" header="Nombre del Rol" />
                    <Column header="Acciones" style="width: 150px">
                        <template #body="slotProps">
                            <Button icon="pi pi-pencil" class="p-button-text" @click="editRole(slotProps.data)" />
                            <Button icon="pi pi-trash" class="p-button-text p-button-danger"
                                @click="confirmDeleteRole(slotProps.data)" />
                        </template>
                    </Column>
                </DataTable>
            </div>

            <!-- Diálogo Crear/Editar Rol -->
            <Dialog v-model:visible="roleDialog" :header="isEditMode ? 'Editar Rol' : 'Nuevo Rol'" :modal="true"
                :style="{ width: '450px' }">
                <div class="p-fluid">
                    <div class="field">
                        <label for="nombreRol">Nombre del Rol</label>
                        <InputText id="nombreRol" v-model="rol.Nombre"
                            :class="{ 'p-invalid': submitted && !rol.Nombre }" />
                        <small class="text-red-500" v-if="submitted && !rol.Nombre">El nombre es requerido</small>
                    </div>
                </div>
                <template #footer>
                    <Button label="Cancelar" icon="pi pi-times" text @click="hideDialog" :disabled="loading" />
                    <Button label="Guardar" icon="pi pi-check" @click="saveRole" :loading="loading" />
                </template>
            </Dialog>

            <!-- Diálogo Confirmar Eliminación -->
            <Dialog v-model:visible="deleteRoleDialog" header="Confirmar Eliminación" :modal="true"
                :style="{ width: '400px' }">
                <span>¿Está seguro de eliminar el rol <b>{{ rol.Nombre }}</b>?</span>
                <template #footer>
                    <Button label="No" icon="pi pi-times" text @click="deleteRoleDialog = false" :disabled="loading" />
                    <Button label="Sí" icon="pi pi-check" class="p-button-danger" @click="deleteRole"
                        :loading="loading" />
                </template>
            </Dialog>
        </TabPanel>
    </TabView>
</template>
