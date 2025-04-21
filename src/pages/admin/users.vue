<script setup>
import { ref, onMounted } from "vue";
import { useToast } from "primevue/usetoast";
import { UserService } from "@/services/UserService";
import { useAuthStore } from "@/stores/auth";
import Password from "primevue/password";
import Checkbox from "primevue/checkbox";

const toast = useToast();
const auth = useAuthStore();
const dt = ref();
const users = ref([]);
const userDialog = ref(false);
const deleteUserDialog = ref(false);
const selectedUsers = ref();
const submitted = ref(false);
const filters = ref({
  global: { value: null, matchMode: "contains" },
});

onMounted(async () => {
  try {
    // Check if we have a token
    const token = localStorage.getItem("token");
    if (!token) {
      toast.add({
        severity: "error",
        summary: "Error",
        detail: "Debe iniciar sesión primero",
        life: 3000,
      });
      return;
    }

    const response = await UserService.getUsers();
    console.log("API Response:", response);

    if (response.data) {
      users.value = Array.isArray(response.data)
        ? response.data
        : response.data.users || [];
    } else {
      users.value = [];
    }

    console.log("Processed users:", users.value);
  } catch (error) {
    console.error("Error loading users:", error);

    if (error.response?.status === 401) {
      toast.add({
        severity: "error",
        summary: "Error",
        detail: "Sesión expirada. Por favor, inicie sesión nuevamente",
        life: 3000,
      });
      // Optionally, redirect to login page or handle session expiration
    } else {
      toast.add({
        severity: "error",
        summary: "Error",
        detail: error.response?.data?.message || "Error al cargar usuarios",
        life: 3000,
      });
    }
  }
});

const getRoleName = (rol) => {
  if (typeof rol === "object" && rol !== null) {
    return rol.name;
  }
  return rol;
};

const hideDialog = () => {
  userDialog.value = false;
  submitted.value = false;
};

const showPasswordFields = ref(false);
const newPassword = ref("");
const confirmPassword = ref("");

// Add new ref for student dialog
const studentDialog = ref(false);
const currentUserId = ref(null);

// Modify the user ref structure
const user = ref({
  Usuario: "",
  Rol: "user", // Set default role
  Clave: "",
  Clave_confirmation: "",
});

// Remove the roles array since we won't use it anymore
// const roles = [...] (remove this)

// Modify openNew to set default role
const openNew = () => {
  user.value = {
    Usuario: "",
    Rol: "user",
    Clave: "",
    Clave_confirmation: "",
  };
  submitted.value = false;
  userDialog.value = true;
};

// Modify saveUser function
const saveUser = async () => {
  submitted.value = true;

  if (user.value.Usuario?.trim() && user.value.Clave?.trim()) {
    try {
      const userData = {
        Usuario: user.value.Usuario,
        Rol: "user",
        Clave: user.value.Clave,
        Clave_confirmation: user.value.Clave_confirmation,
      };

      const response = await UserService.registerUser(userData);

      // Refresh the users list
      const usersResponse = await UserService.getUsers();
      users.value = Array.isArray(usersResponse.data)
        ? usersResponse.data
        : usersResponse.data.users || [];

      toast.add({
        severity: "success",
        summary: "Éxito",
        detail: "Usuario creado correctamente",
        life: 3000,
      });

      userDialog.value = false;
      user.value = {
        Usuario: "",
        Rol: "user",
        Clave: "",
        Clave_confirmation: "",
      };
    } catch (error) {
      console.error("Error details:", error.response?.data);
      // Show success message if user was created despite error
      if (error.response?.status === 200 || error.response?.status === 201) {
        toast.add({
          severity: "success",
          summary: "Éxito",
          detail: "Usuario creado correctamente",
          life: 3000,
        });
        userDialog.value = false;
        // Refresh users list
        const usersResponse = await UserService.getUsers();
        users.value = Array.isArray(usersResponse.data)
          ? usersResponse.data
          : usersResponse.data.users || [];
      } else {
        let errorMessage = "Error al crear el usuario";
        if (error.response?.data?.errors) {
          errorMessage = Object.values(error.response.data.errors)
            .flat()
            .join(", ");
        } else if (error.response?.data?.message) {
          errorMessage = error.response.data.message;
        }
        toast.add({
          severity: "error",
          summary: "Error",
          detail: errorMessage,
          life: 5000,
        });
      }
    }
  }
};

const deleteUser = async () => {
  try {
    await UserService.deleteUser(user.value.Id_Usuario);
    users.value = users.value.filter(
      (val) => val.Id_Usuario !== user.value.Id_Usuario
    );
    deleteUserDialog.value = false;
    user.value = {};

    toast.add({
      severity: "success",
      summary: "Éxito",
      detail: "Usuario Eliminado",
      life: 3000,
    });
  } catch (error) {
    console.error("Error deleting user:", error);
    toast.add({
      severity: "error",
      summary: "Error",
      detail: error.response?.data?.message || "Error al eliminar usuario",
      life: 3000,
    });
  }
};

const deleteSelectedUsers = async () => {
  try {
    for (const user of selectedUsers.value) {
      await UserService.deleteUser(user.Id_Usuario);
    }

    users.value = users.value.filter(
      (val) => !selectedUsers.value.includes(val)
    );
    deleteUsersDialog.value = false;
    selectedUsers.value = null;

    toast.add({
      severity: "success",
      summary: "Éxito",
      detail: "Usuarios Eliminados",
      life: 3000,
    });
  } catch (error) {
    console.error("Error deleting users:", error);
    toast.add({
      severity: "error",
      summary: "Error",
      detail: error.response?.data?.message || "Error al eliminar usuarios",
      life: 3000,
    });
  }
};

// Add function to open student dialog
// First, update the studentData ref structure
const studentData = ref({
  Nro_Registro: "",
  Carnet: "",
  Nombre: "",
  Apellido: "",
  Correo: "",
  Carrera: "",
  Id_Usuario: null,
});

// Update the openStudentDialog function
const openStudentDialog = (userData) => {
  console.log("Opening student dialog for user:", userData);
  studentData.value = {
    Nro_Registro: "",
    Carnet: "",
    Nombre: "",
    Apellido: "",
    Correo: "",
    Carrera: "",
    Id_Usuario: userData.Id_Usuario,
  };
  studentDialog.value = true;
};

// Update the saveStudent function
const saveStudent = async () => {
  try {
    // Validate required fields
    if (!studentData.value.Id_Usuario) {
      throw new Error("Usuario no seleccionado");
    }

    console.log("Sending student data:", studentData.value);
    const formData = {
      Nro_Registro: studentData.value.Nro_Registro,
      Carnet: studentData.value.Carnet,
      Nombre: studentData.value.Nombre,
      Apellido: studentData.value.Apellido,
      Correo: studentData.value.Correo,
      Carrera: studentData.value.Carrera,
      Id_Usuario: studentData.value.Id_Usuario,
    };

    await UserService.createStudent(formData);

    toast.add({
      severity: "success",
      summary: "Éxito",
      detail: "Perfil de estudiante creado",
      life: 3000,
    });

    // Refresh users list
    const response = await UserService.getUsers();
    users.value = Array.isArray(response.data)
      ? response.data
      : response.data.users || [];

    studentDialog.value = false;
    studentData.value = {
      Nro_Registro: "",
      Carnet: "",
      Nombre: "",
      Apellido: "",
      Correo: "",
      Carrera: "",
      Id_Usuario: null,
    };
  } catch (error) {
    console.error("Error creating student:", error);
    toast.add({
      severity: "error",
      summary: "Error",
      detail:
        error.response?.data?.message ||
        error.message ||
        "Error al crear perfil de estudiante",
      life: 3000,
    });
  }
};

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
        dataKey="Id_Usuario"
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
          field="Id_Usuario"
          header="ID"
          sortable
          style="min-width: 8rem"
        ></Column>
        <Column
          field="Usuario"
          header="Usuario"
          sortable
          style="min-width: 12rem"
        ></Column>
        <Column
          field="Rol"
          header="Rol"
          sortable
          style="min-width: 10rem"
        ></Column>
        <Column :exportable="false" style="min-width: 12rem">
          <template #body="slotProps">
            <Button
              icon="pi pi-user-plus"
              outlined
              rounded
              class="mr-2"
              @click="openStudentDialog(slotProps.data)"
              v-if="slotProps.data.Rol === 'user'"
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
      header="Crear Usuario"
      :modal="true"
    >
      <div class="flex flex-col gap-6">
        <div>
          <label for="usuario" class="block font-bold mb-3">Usuario</label>
          <InputText
            id="usuario"
            v-model.trim="user.Usuario"
            required="true"
            autofocus
            :class="{ 'p-invalid': submitted && !user.Usuario }"
            class="w-full"
          />
          <small class="text-red-500" v-if="submitted && !user.Usuario">
            El usuario es requerido y debe tener al menos 3 caracteres.
          </small>
        </div>

        <div>
          <label for="clave" class="block font-bold mb-3">Contraseña</label>
          <Password
            v-model="user.Clave"
            id="clave"
            toggleMask
            class="w-full"
            :class="{ 'p-invalid': submitted && !user.Clave }"
          />
          <small class="text-red-500" v-if="submitted && !user.Clave">
            La contraseña es requerida y debe tener al menos 6 caracteres.
          </small>
        </div>

        <div>
          <label for="claveConfirmation" class="block font-bold mb-3"
            >Confirmar Contraseña</label
          >
          <Password
            v-model="user.Clave_confirmation"
            id="claveConfirmation"
            toggleMask
            class="w-full"
            :class="{
              'p-invalid': submitted && user.Clave !== user.Clave_confirmation,
            }"
          />
          <small
            class="text-red-500"
            v-if="submitted && user.Clave !== user.Clave_confirmation"
          >
            Las contraseñas no coinciden.
          </small>
        </div>
      </div>

      <template #footer>
        <Button label="Cancelar" icon="pi pi-times" text @click="hideDialog" />
        <Button label="Guardar" icon="pi pi-check" @click="saveUser" />
      </template>
    </Dialog>

    <Dialog
      v-model:visible="studentDialog"
      :style="{ width: '450px' }"
      header="Crear Perfil de Estudiante"
      :modal="true"
    >
      <div class="flex flex-col gap-4">
        <div>
          <label for="nroRegistro" class="block font-bold mb-3"
            >Número de Registro</label
          >
          <InputText
            id="nroRegistro"
            v-model="studentData.Nro_Registro"
            required="true"
            class="w-full"
          />
        </div>

        <div>
          <label for="carnet" class="block font-bold mb-3">Carnet</label>
          <InputText
            id="carnet"
            v-model="studentData.Carnet"
            required="true"
            class="w-full"
          />
        </div>

        <div>
          <label for="nombre" class="block font-bold mb-3">Nombre</label>
          <InputText
            id="nombre"
            v-model="studentData.Nombre"
            required="true"
            class="w-full"
          />
        </div>

        <div>
          <label for="apellido" class="block font-bold mb-3">Apellido</label>
          <InputText
            id="apellido"
            v-model="studentData.Apellido"
            required="true"
            class="w-full"
          />
        </div>

        <div>
          <label for="correo" class="block font-bold mb-3">Correo</label>
          <InputText
            id="correo"
            v-model="studentData.Correo"
            required="true"
            type="email"
            class="w-full"
          />
        </div>

        <div>
          <label for="carrera" class="block font-bold mb-3">Carrera</label>
          <InputText
            id="carrera"
            v-model="studentData.Carrera"
            required="true"
            class="w-full"
          />
        </div>
      </div>

      <template #footer>
        <Button
          label="Cancelar"
          icon="pi pi-times"
          text
          @click="studentDialog = false"
        />
        <Button label="Guardar" icon="pi pi-check" @click="saveStudent" />
      </template>
    </Dialog>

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
