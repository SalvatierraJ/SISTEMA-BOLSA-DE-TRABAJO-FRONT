<script setup>
import { ref, onMounted } from "vue";
import { useToast } from "primevue/usetoast";
import { UserService } from "@/services/UserService";

const toast = useToast();
const dt = ref();
const users = ref([]);
const userDialog = ref(false);
const deleteUserDialog = ref(false);
const user = ref({});
const selectedUsers = ref();
const submitted = ref(false);
const filters = ref({
  global: { value: null, matchMode: "contains" },
});

const roles = [
  { name: "Administrador", code: "ADMIN" },
  { name: "Usuario", code: "USER" },
  { name: "Estudiante", code: "STUDENT" },
];

onMounted(() => {
  UserService.getUsers().then((data) => (users.value = data));
});

const getRoleName = (rol) => {
  if (typeof rol === "object" && rol !== null) {
    return rol.name;
  }
  return rol;
};

const openNew = () => {
  user.value = {};
  submitted.value = false;
  userDialog.value = true;
};

const hideDialog = () => {
  userDialog.value = false;
  submitted.value = false;
};

// Add new refs
const showPasswordFields = ref(false);
const newPassword = ref("");
const confirmPassword = ref("");

// Add Password and Checkbox imports at the top with other imports
import Password from 'primevue/password';
import Checkbox from 'primevue/checkbox';

// Modify saveUser function
const saveUser = () => {
  submitted.value = true;

  if (
    user.value.nombre?.trim() &&
    user.value.apellido?.trim() &&
    user.value.email?.trim()
  ) {
    if (
      showPasswordFields.value &&
      newPassword.value !== confirmPassword.value
    ) {
      toast.add({
        severity: "error",
        summary: "Error",
        detail: "Las contraseñas no coinciden",
        life: 3000,
      });
      return;
    }

    if (user.value.id) {
      if (showPasswordFields.value && newPassword.value) {
        user.value.password = "********";
      }
      users.value[findIndexById(user.value.id)] = user.value;
      toast.add({
        severity: "success",
        summary: "Éxito",
        detail: "Usuario Actualizado",
        life: 3000,
      });
    } else {
      user.value.id = createId();
      user.value.password = "********";
      users.value.push(user.value);
      toast.add({
        severity: "success",
        summary: "Éxito",
        detail: "Usuario Creado",
        life: 3000,
      });
    }

    userDialog.value = false;
    user.value = {};
    showPasswordFields.value = false;
    newPassword.value = "";
    confirmPassword.value = "";
  }
};

// Modify editUser function
const editUser = (editUser) => {
  user.value = { ...editUser };
  showPasswordFields.value = false;
  newPassword.value = "";
  confirmPassword.value = "";
  userDialog.value = true;
};

const confirmDeleteUser = (editUser) => {
  user.value = editUser;
  deleteUserDialog.value = true;
};

const deleteUser = () => {
  users.value = users.value.filter((val) => val.id !== user.value.id);
  deleteUserDialog.value = false;
  user.value = {};
  toast.add({
    severity: "success",
    summary: "Éxito",
    detail: "Usuario Eliminado",
    life: 3000,
  });
};

const createId = () => {
  return users.value.length
    ? Math.max(...users.value.map((user) => user.id)) + 1
    : 1;
};

const findIndexById = (id) => {
  return users.value.findIndex((user) => user.id === id);
};
// Add these imports
import Button from "primevue/button";
import Dialog from "primevue/dialog";
import InputText from "primevue/inputtext";
import Dropdown from "primevue/dropdown";
import Column from "primevue/column";
import DataTable from "primevue/datatable";
import Toolbar from "primevue/toolbar";

// Add this missing ref
const deleteUsersDialog = ref(false);

// Add these missing functions
const confirmDeleteSelected = () => {
  deleteUsersDialog.value = true;
};

const deleteSelectedUsers = () => {
  users.value = users.value.filter((val) => !selectedUsers.value.includes(val));
  deleteUsersDialog.value = false;
  selectedUsers.value = null;
  toast.add({
    severity: "success",
    summary: "Éxito",
    detail: "Usuarios Eliminados",
    life: 3000,
  });
};

const exportCSV = () => {
  dt.value.exportCSV();
};
</script>

<template>
  <div>
    <div class="card">
      <Toolbar class="mb-6">
        <template #start>
          <Button
            label="Nuevo Usuario"
            icon="pi pi-plus"
            severity="secondary"
            class="mr-2"
            @click="openNew"
          />
          <Button
            label="Eliminar"
            icon="pi pi-trash"
            severity="secondary"
            @click="confirmDeleteSelected"
            :disabled="!selectedUsers || !selectedUsers.length"
          />
        </template>

        <template #end>
          <Button
            label="Exportar"
            icon="pi pi-upload"
            severity="secondary"
            @click="exportCSV($event)"
          />
        </template>
      </Toolbar>

      <DataTable
        ref="dt"
        v-model:selection="selectedUsers"
        :value="users"
        dataKey="id"
        :paginator="true"
        :rows="10"
        :filters="filters"
        paginatorTemplate="FirstPageLink PrevPageLink PageLinks NextPageLink LastPageLink CurrentPageReport RowsPerPageDropdown"
        :rowsPerPageOptions="[5, 10, 25]"
        currentPageReportTemplate="Mostrando {first} a {last} de {totalRecords} usuarios"
      >
        <template #header>
          <div class="flex flex-wrap gap-2 items-center justify-between">
            <h4 class="m-0">Gestión de Usuarios</h4>
            <span class="p-input-icon-left">
              <i class="pi pi-search" />
              <InputText
                v-model="filters['global'].value"
                placeholder="Buscar..."
              />
            </span>
          </div>
        </template>
        <Column selectionMode="multiple" style="width: 3rem"></Column>
        <Column
          field="id"
          header="ID"
          sortable
          style="min-width: 8rem"
        ></Column>
        <Column
          field="nombre"
          header="Nombre"
          sortable
          style="min-width: 12rem"
        ></Column>
        <Column
          field="apellido"
          header="Apellido"
          sortable
          style="min-width: 12rem"
        ></Column>
        <Column
          field="email"
          header="Email"
          sortable
          style="min-width: 12rem"
        ></Column>
        <Column
          field="password"
          header="Contraseña"
          style="min-width: 10rem"
        ></Column>
        <Column field="rol" header="Rol" sortable style="min-width: 10rem">
          <template #body="slotProps">
            {{ getRoleName(slotProps.data.rol) }}
          </template>
        </Column>
        <Column :exportable="false" style="min-width: 12rem">
          <template #body="slotProps">
            <Button
              icon="pi pi-pencil"
              outlined
              rounded
              class="mr-2"
              @click="editUser(slotProps.data)"
            />
            <Button
              icon="pi pi-trash"
              outlined
              rounded
              severity="danger"
              @click="confirmDeleteUser(slotProps.data)"
            />
          </template>
        </Column>
      </DataTable>
    </div>

    <!-- Update the Dialog header -->
    <Dialog
        v-model:visible="userDialog"
        :style="{ width: '450px' }"
        :header="user.id ? 'Editar Usuario' : 'Crear Usuario'"
        :modal="true"
    >
        <div class="flex flex-col gap-6">
        <div>
          <label for="nombre" class="block font-bold mb-3">Nombre</label>
          <InputText
            id="nombre"
            v-model.trim="user.nombre"
            required="true"
            autofocus
            :class="{ 'p-invalid': submitted && !user.nombre }"
            class="w-full"
          />
          <small class="text-red-500" v-if="submitted && !user.nombre"
            >El nombre es requerido.</small
          >
        </div>

        <div>
          <label for="apellido" class="block font-bold mb-3">Apellido</label>
          <InputText
            id="apellido"
            v-model.trim="user.apellido"
            required="true"
            :class="{ 'p-invalid': submitted && !user.apellido }"
            class="w-full"
          />
          <small class="text-red-500" v-if="submitted && !user.apellido"
            >El apellido es requerido.</small
          >
        </div>

        <div>
          <label for="email" class="block font-bold mb-3">Email</label>
          <InputText
            id="email"
            v-model="user.email"
            required="true"
            type="email"
            :class="{ 'p-invalid': submitted && !user.email }"
            class="w-full"
          />
          <small class="text-red-500" v-if="submitted && !user.email"
            >El email es requerido.</small
          >
        </div>

        <div>
          <label for="rol" class="block font-bold mb-3">Rol</label>
          <Dropdown
            id="rol"
            v-model="user.rol"
            :options="roles"
            optionLabel="name"
            placeholder="Seleccione un rol"
            class="w-full"
          />
        </div>

        <!-- Add back the checkbox for password change -->
        <div v-if="user.id" class="flex items-center gap-2">
            <Checkbox v-model="showPasswordFields" :binary="true" id="showPassword" />
            <label for="showPassword" class="font-bold">Cambiar contraseña</label>
        </div>

        <!-- Password fields -->
        <div v-if="!user.id" class="flex flex-col gap-4">
            <div>
                <label for="newPassword" class="block font-bold mb-3">Contraseña</label>
                <Password v-model="newPassword" id="newPassword" toggleMask class="w-full" />
            </div>
        
            <div>
                <label for="confirmPassword" class="block font-bold mb-3">Confirmar Contraseña</label>
                <Password v-model="confirmPassword" id="confirmPassword" toggleMask class="w-full" />
            </div>
        </div>

        <div v-if="user.id && showPasswordFields" class="flex flex-col gap-4">
            <div>
                <label for="newPassword" class="block font-bold mb-3">Nueva Contraseña</label>
                <Password v-model="newPassword" id="newPassword" toggleMask class="w-full" />
            </div>
        
            <div>
                <label for="confirmPassword" class="block font-bold mb-3">Confirmar Contraseña</label>
                <Password v-model="confirmPassword" id="confirmPassword" toggleMask class="w-full" />
            </div>
        </div>
      </div>

      <template #footer>
        <Button label="Cancelar" icon="pi pi-times" text @click="hideDialog" />
        <Button label="Guardar" icon="pi pi-check" @click="saveUser" />
      </template>
    </Dialog>

    <!-- Keep the delete confirmation dialogs -->
    <Dialog
      v-model:visible="deleteUserDialog"
      :style="{ width: '450px' }"
      header="Confirmar"
      :modal="true"
    >
      <div class="confirmation-content">
        <i class="pi pi-exclamation-triangle mr-3" style="font-size: 2rem" />
        <span>¿Está seguro de eliminar este usuario?</span>
      </div>
      <template #footer>
        <Button
          label="No"
          icon="pi pi-times"
          text
          @click="deleteUserDialog = false"
        />
        <Button
          label="Sí"
          icon="pi pi-check"
          severity="danger"
          @click="deleteUser"
        />
      </template>
    </Dialog>

    <Dialog
      v-model:visible="deleteUsersDialog"
      :style="{ width: '450px' }"
      header="Confirmar"
      :modal="true"
    >
      <div class="confirmation-content">
        <i class="pi pi-exclamation-triangle mr-3" style="font-size: 2rem" />
        <span v-if="selectedUsers"
          >¿Está seguro de eliminar los usuarios seleccionados?</span
        >
      </div>
      <template #footer>
        <Button
          label="No"
          icon="pi pi-times"
          text
          @click="deleteUsersDialog = false"
        />
        <Button
          label="Sí"
          icon="pi pi-check"
          severity="danger"
          @click="deleteSelectedUsers"
        />
      </template>
    </Dialog>
  </div>
</template>

<style scoped>
.p-datatable {
  box-shadow: 0 4px 6px -1px rgb(0 0 0 / 0.1);
  border-radius: 0.5rem;
}

.p-toolbar {
  background-color: white;
  border-radius: 0.5rem;
  margin-bottom: 1rem;
}

:deep(.p-button) {
  border-radius: 0.5rem;
}

:deep(.p-dialog) {
  border-radius: 1rem;
}

:deep(.p-inputtext) {
  border-radius: 0.5rem;
}

:deep(.p-dropdown) {
  border-radius: 0.5rem;
}

:deep(.p-dialog-content) {
  padding: 2rem;
}

:deep(.p-dialog .p-dialog-header) {
  padding: 1.5rem 2rem;
}

:deep(.p-dialog .p-dialog-footer) {
  padding: 1.5rem 2rem;
}

:deep(.p-password) {
  width: 100%;
}

:deep(.p-password-input) {
  width: 100%;
  border-radius: 0.5rem;
}

:deep(.p-password i) {
  font-size: 1.2rem;
  right: 0.5rem;
}

:deep(.p-password .p-icon) {
  width: 1.2rem;
  height: 1.2rem;
}
</style>
