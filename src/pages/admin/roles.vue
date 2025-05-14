<script setup>
import { onMounted, ref } from 'vue';
import { useToast } from 'primevue/usetoast';
import { useRoleStore } from '@/stores/RolStore.js';
import { useUserStore } from '@/stores/userStore.js';
import TabView from 'primevue/tabview';
import TabPanel from 'primevue/tabpanel';
import Button from "primevue/button";
import Dialog from "primevue/dialog";
import InputText from "primevue/inputtext";
import Column from "primevue/column";
import DataTable from "primevue/datatable";
import Toolbar from "primevue/toolbar";
import Password from "primevue/password";
import InputNumber from "primevue/inputnumber";
import Dropdown from "primevue/dropdown";
import { computed } from 'vue';
const loadingSave = ref(false);

const dt = ref();
const userDialog = ref(false);
const submitted = ref(false);
const filters = ref({
    global: { value: null, matchMode: "contains" },
});
const userStore = useUserStore();

const modoEdicion = ref(false);
const createDialog = ref(false);
const editDialog = ref(false);
const deleteUserDialog = ref(false);
const selectedUsers = ref();
const loadingDelete = ref(false);

const userData = ref({
  CI: '',
  Nombre: '',
  Apellido1: '',
  Apellido2: '',
  Telefonos: [{ numero: null, },],
  Correo: '',
  Usuario: '',
  Clave: '',
  Clave_confirmation: '',
  Id_Rol: ''
});
const buscarCIoNombre = ref('');
const usuarioExistente = ref(null);
const crearNuevoUsuario = ref(false);
const credencialesDialog = ref(false);
const credenciales = ref({
  Usuario: '',
  Clave: '',
  Estado: 'Activo',
});
const usuarioEditandoCredenciales = ref(null);

const toast = useToast();
const roleStore = useRoleStore();

const roleDialog = ref(false);
const deleteRoleDialog = ref(false);
const rol = ref({});
const loading = ref(false);
const isEditMode = ref(false);



onMounted(async () => {
    roleStore.fetchRoles();
    await roleStore.fetchRoles();
    await userStore.fetchUsers();

});

function openNew() {
    rol.value = { Nombre: '' };
    isEditMode.value = false;
    roleDialog.value = true;

    createDialog.value = true;
    usuarioExistente.value = null;
    crearNuevoUsuario.value = false;
    buscarCIoNombre.value = '';
    userData.value = {
        CI: '', Nombre: '', Apellido1: '', Apellido2: '',
        Telefonos: [{ numero: null }], Correo: '', Usuario: '',
        Clave: '', Clave_confirmation: '', Id_Rol: ''
    };
    submitted.value = false;
    userDialog.value = true;
}

function editRole(r) {
    rol.value = { ...r };
    isEditMode.value = true;
    roleDialog.value = true;
}

function hideDialog() {
    roleDialog.value = false;
    submitted.value = false;
    userDialog.value = false;
    createDialog.value = false;
    editDialog.value = false;
    submitted.value = false;
    usuarioExistente.value = null;
    crearNuevoUsuario.value = false;
    buscarCIoNombre.value = '';
    userData.value = {
        CI: '', Nombre: '', Apellido1: '', Apellido2: '',
        Telefonos: [{ numero: null }], Correo: '', Usuario: '',
        Clave: '', Clave_confirmation: '', Id_Rol: ''
    };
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
                formData.append("Nombre", rol.value.Nombre);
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

///---------------------------------------

function editUser(user) {
    editDialog.value = true;
    usuarioExistente.value = user;
    userData.value = {
        CI: user.personas[0]?.CI || '',
        Nombre: user.personas[0]?.Nombre || '',
        Apellido1: user.personas[0]?.Apellido1 || '',
        Apellido2: user.personas[0]?.Apellido2 || '',
        Correo: user.personas[0]?.Correo || '',
        Telefonos: user.personas[0]?.telefonos || [{ numero: null }],
        Usuario: user.Usuario,
        Id_Rol: user.rol?.Id_Rol,
        Clave: '',
        Clave_confirmation: ''
    };
}
function seleccionarUsuarioExistente(user) {
    usuarioExistente.value = user;
    crearNuevoUsuario.value = false;

    userData.value = {
        CI: user.personas[0]?.CI || '',
        Nombre: user.personas[0]?.Nombre || '',
        Apellido1: user.personas[0]?.Apellido1 || '',
        Apellido2: user.personas[0]?.Apellido2 || '',
        Correo: user.personas[0]?.Correo || '',
        Telefonos: user.personas[0]?.telefonos || [{ numero: null }],
        Usuario: user.Usuario,
        Id_Rol: user.rol?.Id_Rol,
        Clave: '',
        Clave_confirmation: ''
    };
}


async function saveUser() {
    submitted.value = true;
    loadingSave.value = true;

    try {
        if (editDialog.value && usuarioExistente.value) {
            // Modo edición completo
            const payload = new FormData();
            payload.append('_method', 'PUT');
            payload.append('CI', userData.value.CI);
            payload.append('Nombre', userData.value.Nombre);
            payload.append('Apellido1', userData.value.Apellido1);
            payload.append('Apellido2', userData.value.Apellido2);
            payload.append('Correo', userData.value.Correo);
            payload.append('Usuario', userData.value.Usuario);
            payload.append('Id_Rol', userData.value.Id_Rol);
            userData.value.Telefonos.forEach((tel, i) => {
                payload.append(`Telefonos[${i}]`, tel.numero);
            });

            await userStore.updateUserAdministrator(usuarioExistente.value.personas[0].Id_Persona, payload);
            toast.add({ severity: 'success', summary: 'Éxito', detail: 'Administrador actualizado correctamente', life: 3000 });

        } else if (usuarioExistente.value && !editDialog.value) {
            // Solo asignar rol a usuario existente
            const payload = new FormData();
            payload.append('_method', 'PUT');
            payload.append('Id_Rol', userData.value.Id_Rol);

            await userStore.updateUser(usuarioExistente.value.Id_Usuario, payload);
            toast.add({ severity: 'success', summary: 'Éxito', detail: 'Rol asignado correctamente', life: 3000 });

        } else {
            // Crear nuevo
            const { CI, Nombre, Apellido1, Correo, Id_Rol } = userData.value;
            if (!CI || !Nombre || !Apellido1 || !Correo || !Id_Rol) {
                toast.add({ severity: 'error', summary: 'Error', detail: 'Todos los campos obligatorios deben completarse', life: 3000 });
                return;
            }

            const payload = {
                ...userData.value,
                Telefonos: userData.value.Telefonos.map(t => t.numero),
            };

            await userStore.createUserAdministrator(payload);
            toast.add({ severity: 'success', summary: 'Éxito', detail: 'Administrador creado correctamente', life: 3000 });
        }

        await userStore.fetchUsers();
        hideDialog(); // limpia todo
    } catch (error) {
        toast.add({ severity: 'error', summary: 'Error', detail: 'No se pudo completar la operación', life: 3000 });
    } finally {
        loadingSave.value = false;
    }
}
const filteredUsers = computed(() => {
    return userStore.users.filter(user =>
        user.rol?.Nombre !== 'Estudiante' && user.rol?.Nombre !== 'Empresa'
    );
});
const usuariosFiltrados = computed(() => {
    if (!buscarCIoNombre.value) return [];
    const criterio = buscarCIoNombre.value.toLowerCase();
    return userStore.users.filter(u =>
        u.personas[0]?.CI?.toString().includes(criterio) ||
        `${u.personas[0]?.Nombre} ${u.personas[0]?.Apellido1} ${u.personas[0]?.Apellido2}`.toLowerCase().includes(criterio)
    );
});

const filteredRoles = computed(() => {
    return roleStore.Roles;
});
async function saveCredenciales() {
    loading.value = true;
    try {
        const payload = new FormData();
        payload.append('_method', 'PUT');

        if (credenciales.value.Clave && credenciales.value.Usuario) {
            payload.append('Clave', credenciales.value.Clave);
            payload.append('Usuario', credenciales.value.Usuario);
        }
        payload.append('Estado', credenciales.value.Estado);

        await userStore.updateAdministratorCredentials(usuarioEditandoCredenciales.value.Id_Usuario, payload);

        toast.add({ severity: 'success', summary: 'Éxito', detail: 'Credenciales actualizadas', life: 3000 });
        credencialesDialog.value = false;
        await userStore.fetchUsers();
    } catch (error) {
        toast.add({ severity: 'error', summary: 'Error', detail: 'No se pudo actualizar', life: 3000 });
    } finally {
        loading.value = false;
    }
}
function openCredencialesDialog(user) {
    usuarioEditandoCredenciales.value = user;
    credenciales.value = {
        Usuario: '',
        Clave: '',
        Estado: user.Estado || 'Activo',
    };
    credencialesDialog.value = true;
}
</script>

<template>
    <TabView>
        <!-- PESTAÑA ESTUDIANTES -->
        <TabPanel header="Gestión de Administradores">
            <div class="card">
                <Toolbar class="mb-6">
                    <template #start>
                        <Button label="Nuevo Administrador" icon="pi pi-plus" severity="secondary" class="mr-2"
                            @click="openNew" />
                    </template>
                    <template #end>
                        <Button label="Exportar" icon="pi pi-upload" severity="secondary" @click="exportCSV($event)" />
                    </template>
                </Toolbar>

                <DataTable ref="dt" v-model:selection="selectedUsers" :value="filteredUsers" dataKey="id"
                    :paginator="true" :rows="10" :filters="filters"
                    paginatorTemplate="FirstPageLink PrevPageLink PageLinks NextPageLink LastPageLink CurrentPageReport RowsPerPageDropdown"
                    :rowsPerPageOptions="[5, 10, 25]"
                    currentPageReportTemplate="Mostrando {first} a {last} de {totalRecords} administradores">

                    <template #header>
                        <div class="flex flex-wrap gap-2 items-center justify-between">
                            <h4 class="m-0">Administradores Registrados</h4>
                            <span class="p-input-icon-left">
                                <i class="pi pi-search" />
                                <InputText v-model="filters['global'].value" placeholder="Buscar..." />
                            </span>
                        </div>
                    </template>

                    <Column selectionMode="multiple" style="width: 3rem"></Column>
                    <Column header="CI" sortable>
                        <template #body="slotProps">
                            {{ slotProps.data.personas?.[0]?.CI || '' }}
                        </template>
                    </Column>

                    <Column header="Nombre" sortable>
                        <template #body="slotProps">
                            {{ slotProps.data.personas?.[0]?.Nombre || '' }}
                        </template>
                    </Column>

                    <Column header="Apellido" sortable>
                        <template #body="slotProps">
                            {{ slotProps.data.personas?.[0]?.Apellido1 || '' }}
                        </template>
                    </Column>

                    <Column header="Correo" sortable>
                        <template #body="slotProps">
                            {{ slotProps.data.personas?.[0]?.Correo || '' }}
                        </template>
                    </Column>

                    <Column field="Usuario" header="Usuario" sortable></Column>
                    <Column field="rol.Nombre" header="Rol" sortable></Column>

                    <Column :exportable="false" style="min-width: 12rem">
                        <template #body="slotProps">
                            <Button icon="pi pi-pencil" outlined rounded class="mr-2"
                                @click="editUser(slotProps.data)" />
                            <Button icon="pi pi-key" severity="info" outlined rounded class="mr-2"
                                @click="openCredencialesDialog(slotProps.data)" />

                        </template>
                    </Column>
                </DataTable>
            </div>

            <Dialog v-model:visible="createDialog" :style="{ width: '500px' }" header="Registrar Administrador"
                :modal="true">
                <div class="p-fluid p-4">
                    <!-- Búsqueda de usuario existente -->
                    <div class="field" v-if="!usuarioExistente && !crearNuevoUsuario">
                        <label>Buscar Usuario por CI o Nombre completo</label>
                        <InputText v-model="buscarCIoNombre" class="w-full" placeholder="Buscar..." />

                        <ul v-if="usuariosFiltrados.length && !usuarioExistente">
                            <li v-for="user in usuariosFiltrados" :key="user.id" class="mt-1">
                                <Button @click="seleccionarUsuarioExistente(user)" class="w-full" text icon="pi pi-user"
                                    :label="`${user.personas[0]?.CI} - ${user.personas[0]?.Nombre} ${user.personas[0]?.Apellido1}`" />
                            </li>
                        </ul>
                    </div>

                    <!-- Switch para permitir insertar si no existe -->
                    <div v-if="!usuarioExistente" class="mt-2">
                        <label class="block mb-1">¿Insertar nuevo usuario?</label>
                        <InputSwitch v-model="crearNuevoUsuario" />
                    </div>

                    <!-- Formulario -->
                    <div v-if="crearNuevoUsuario || usuarioExistente">
                        <div class="field" v-if="crearNuevoUsuario">
                            <label for="ci">CI*</label>
                            <InputNumber v-model="userData.CI" :useGrouping="false" class="w-full" />
                        </div>
                        <div class="field" v-if="crearNuevoUsuario">
                            <label>Nombre*</label>
                            <InputText v-model="userData.Nombre" class="w-full" />
                        </div>
                        <div class="field" v-if="crearNuevoUsuario">
                            <label>Apellido Paterno*</label>
                            <InputText v-model="userData.Apellido1" class="w-full" />
                        </div>
                        <div class="field" v-if="crearNuevoUsuario">
                            <label>Apellido Materno</label>
                            <InputText v-model="userData.Apellido2" class="w-full" />
                        </div>
                        <div class="field" v-if="crearNuevoUsuario">
                            <label>Correo*</label>
                            <InputText v-model="userData.Correo" class="w-full" />
                        </div>
                        <div class="field" v-if="crearNuevoUsuario">
                            <label>Teléfonos*</label>
                            <div v-for="(tel, i) in userData.Telefonos" :key="i" class="flex gap-2">
                                <InputNumber v-model="tel.numero" class="w-full" :useGrouping="false" />
                                <Button icon="pi pi-trash" severity="danger" @click="userData.Telefonos.splice(i, 1)"
                                    v-if="userData.Telefonos.length > 1" />
                            </div>
                            <Button label="Agregar Teléfono" icon="pi pi-plus"
                                @click="userData.Telefonos.push({ numero: null })" class="mt-2" />
                        </div>

                        <!-- Este campo siempre visible -->
                        <div class="field">
                            <label>Rol*</label>
                            <Dropdown v-model="userData.Id_Rol" :options="filteredRoles" optionLabel="Nombre"
                                optionValue="Id_Rol" class="w-full" />
                        </div>
                    </div>
                </div>
                <template #footer>
                    <Button label="Cancelar" icon="pi pi-times" outlined @click="hideDialog" :disabled="loadingSave" />
                    <Button label="Guardar" icon="pi pi-check" @click="saveUser" :loading="loadingSave" />
                </template>
            </Dialog>

            <Dialog v-model:visible="editDialog" header="Editar Administrador" :modal="true"
                :style="{ width: '500px' }">
                <div class="p-fluid p-4">
                    <div class="field">
                        <label>CI</label>
                        <InputNumber v-model="userData.CI" class="w-full" />
                    </div>
                    <div class="field">
                        <label>Nombre</label>
                        <InputText v-model="userData.Nombre" class="w-full" />
                    </div>
                    <div class="field">
                        <label>Apellido Paterno</label>
                        <InputText v-model="userData.Apellido1" class="w-full" />
                    </div>
                    <div class="field">
                        <label>Apellido Materno</label>
                        <InputText v-model="userData.Apellido2" class="w-full" />
                    </div>
                    <div class="field">
                        <label>Correo</label>
                        <InputText v-model="userData.Correo" class="w-full" />
                    </div>
                    <div class="field">
                        <label>Teléfonos</label>
                        <div v-for="(tel, i) in userData.Telefonos" :key="i">
                            <InputNumber v-model="tel.numero" class="w-full" />
                        </div>
                    </div>
                    <div class="field">
                        <label>Rol*</label>
                        <Dropdown v-model="userData.Id_Rol" :options="filteredRoles" optionLabel="Nombre"
                            optionValue="Id_Rol" class="w-full" />
                    </div>
                </div>

                <template #footer>
                    <Button label="Cancelar" icon="pi pi-times" outlined @click="hideDialog" :disabled="loadingSave" />
                    <Button label="Guardar Cambios" icon="pi pi-check" @click="saveUser" :loading="loadingSave" />
                </template>
            </Dialog>
            <Dialog v-model:visible="credencialesDialog" header="Editar Credenciales" :modal="true"
                :style="{ width: '450px' }" :closable="!loading" class="p-dialog-sm">
                <div class="grid grid-cols-1 gap-4">
                    <div>
                        <label class="block text-sm font-medium text-gray-700 mb-1">Usuario</label>
                        <InputText v-model="credenciales.Usuario" class="w-full"
                            placeholder="Dejar vacío para mantener la actual" />
                    </div>

                    <div>
                        <label class="block text-sm font-medium text-gray-700 mb-1">Contraseña</label>
                        <Password v-model="credenciales.Clave" class="w-full"
                            placeholder="Dejar vacío para mantener la actual" :feedback="false" toggleMask />
                    </div>

                    <div class="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
                        <div>
                            <label class="block text-sm font-medium text-gray-700 mb-1">Estado del Usuario</label>
                            <span class="text-sm" :class="{
                                'text-green-600': credenciales.Estado === 'Activo',
                                'text-red-600': credenciales.Estado === 'Inactivo',
                            }">
                                {{ credenciales.Estado }}
                            </span>
                        </div>
                        <InputSwitch v-model="credenciales.Estado" trueValue="Activo" falseValue="Inactivo"
                            :class="{ 'p-inputswitch-checked': credenciales.Estado === 'Activo' }" />
                    </div>
                </div>

                <template #footer>
                    <div class="flex justify-end gap-2">
                        <Button label="Cancelar" icon="pi pi-times" text @click="credencialesDialog = false"
                            :disabled="loading" />
                        <Button label="Guardar" icon="pi pi-check" @click="saveCredenciales" :loading="loading"
                            class="p-button-success" />
                    </div>
                </template>
            </Dialog>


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
