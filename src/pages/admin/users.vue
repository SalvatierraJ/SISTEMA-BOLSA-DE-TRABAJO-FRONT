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
const students = ref([]); // Cambiado de users a students
const userDialog = ref(false);
const deleteStudentDialog = ref(false); // Cambiado de deleteUserDialog
const selectedStudents = ref(); // Cambiado de selectedUsers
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

    // Obtener la lista de estudiantes
    const response = await UserService.getStudents();
    console.log("API Response:", response);

    if (response.data) {
      students.value = Array.isArray(response.data)
        ? response.data
        : response.data.students || [];
    } else {
      students.value = [];
    }

    console.log("Processed students:", students.value);
  } catch (error) {
    console.error("Error loading students:", error);

    // Mostrar mensaje de error más detallado
    let errorMessage = "Error al cargar estudiantes";
    if (error.response) {
      console.log("Error response:", error.response);
      if (error.response.data && error.response.data.message) {
        errorMessage = error.response.data.message;
      }
    }

    toast.add({
      severity: "error",
      summary: "Error",
      detail: errorMessage,
      life: 5000,
    });
  }
});

const hideDialog = () => {
  userDialog.value = false;
  submitted.value = false;
};

// Diálogo para editar credenciales
const credentialsDialog = ref(false);
const currentStudentId = ref(null);
const credentials = ref({
  Usuario: "",
  Clave: "",
  Clave_confirmation: "",
});

// Función para abrir el diálogo de credenciales
const openCredentialsDialog = (student) => {
  currentStudentId.value = student.Id_Usuario;
  credentials.value = {
    Usuario: "",
    Clave: "",
    Clave_confirmation: "",
  };
  credentialsDialog.value = true;
};

// Función para guardar las credenciales actualizadas
const saveCredentials = async () => {
  if (
    !credentials.value.Clave ||
    credentials.value.Clave !== credentials.value.Clave_confirmation
  ) {
    toast.add({
      severity: "error",
      summary: "Error",
      detail: "Las contraseñas no coinciden",
      life: 3000,
    });
    return;
  }

  try {
    await UserService.updateUserCredentials(
      currentStudentId.value,
      credentials.value
    );

    toast.add({
      severity: "success",
      summary: "Éxito",
      detail: "Credenciales actualizadas correctamente",
      life: 3000,
    });

    credentialsDialog.value = false;
  } catch (error) {
    console.error("Error updating credentials:", error);
    toast.add({
      severity: "error",
      summary: "Error",
      detail:
        error.response?.data?.message || "Error al actualizar credenciales",
      life: 3000,
    });
  }
};

const studentDialog = ref(false);

const studentData = ref({
  Id_Estudiante: null,
  Nro_Registro: "",
  Carnet: "",
  Nombre: "",
  Apellido: "",
  Correo: "",
  Carrera: "",
  Id_Usuario: null,
});

// Función para abrir el diálogo de nuevo estudiante
const openNew = () => {
  studentData.value = {
    Id_Estudiante: null,
    Nro_Registro: "",
    Carnet: "",
    Nombre: "",
    Apellido: "",
    Correo: "",
    Carrera: "",
    Id_Usuario: null,
  };
  submitted.value = false;
  userDialog.value = true;
};

// Función para editar un estudiante
const editStudent = (student) => {
  studentData.value = { ...student };
  userDialog.value = true;
};

// Función para guardar un estudiante (nuevo o editado)
const saveStudent = async () => {
  submitted.value = true;

  if (!studentData.value.Nro_Registro || !studentData.value.Carnet) {
    return;
  }

  try {
    if (studentData.value.Id_Estudiante) {
      // Actualizar estudiante existente
      await UserService.updateStudent(
        studentData.value.Id_Estudiante,
        studentData.value
      );

      toast.add({
        severity: "success",
        summary: "Éxito",
        detail: "Estudiante actualizado correctamente",
        life: 3000,
      });
    } else {
      // Crear nuevo estudiante
      // Primero verificar si ya existe un usuario con ese nombre de usuario
      const usersResponse = await UserService.getUsers();
      const allUsers = Array.isArray(usersResponse.data)
        ? usersResponse.data
        : usersResponse.data.users || [];

      const existingUser = allUsers.find(
        (u) => u.Usuario === studentData.value.Nro_Registro
      );

      let userId;

      if (existingUser) {
        // Si el usuario ya existe, usar su ID
        userId = existingUser.Id_Usuario;
        console.log("Usuario ya existe, usando ID:", userId);
      } else {
        // Si no existe, crear el usuario
        const userData = {
          Usuario: studentData.value.Nro_Registro,
          Rol: "user",
          Clave: studentData.value.Carnet,
          Clave_confirmation: studentData.value.Carnet,
        };

        console.log("Creando nuevo usuario con datos:", userData);
        const userResponse = await UserService.registerUser(userData);
        console.log("Respuesta de creación de usuario:", userResponse.data);

        // Obtener la lista actualizada de usuarios
        const updatedUsersResponse = await UserService.getUsers();
        const updatedUsers = Array.isArray(updatedUsersResponse.data)
          ? updatedUsersResponse.data
          : updatedUsersResponse.data.users || [];

        // Buscar el usuario recién creado
        const newUser = updatedUsers.find(
          (u) => u.Usuario === userData.Usuario
        );

        if (!newUser) {
          throw new Error("No se pudo encontrar el usuario recién creado");
        }

        userId = newUser.Id_Usuario;
        console.log("Nuevo usuario creado con ID:", userId);
      }

      // Crear el estudiante con el ID del usuario
      const studentFormData = {
        ...studentData.value,
        Id_Usuario: userId,
      };

      console.log("Creando estudiante con datos:", studentFormData);
      await UserService.createStudent(studentFormData);

      toast.add({
        severity: "success",
        summary: "Éxito",
        detail: "Estudiante registrado correctamente",
        life: 3000,
      });
    }

    userDialog.value = false;

    // Actualizar la lista de estudiantes
    const response = await UserService.getStudents();
    students.value = Array.isArray(response.data)
      ? response.data
      : response.data.students || [];
  } catch (error) {
    console.error("Error completo:", error);

    let errorMessage = "Error al registrar estudiante";

    if (error.response) {
      console.error("Respuesta de error:", error.response.data);

      // Verificar si hay un mensaje específico en la respuesta
      if (error.response.data.message) {
        errorMessage = error.response.data.message;
      } else if (error.response.data.error) {
        errorMessage = error.response.data.error;
      } else if (error.response.status === 409) {
        errorMessage =
          "Ya existe un estudiante con ese número de registro o carnet";
      }
    }

    toast.add({
      severity: "error",
      summary: "Error",
      detail: errorMessage,
      life: 5000,
    });
  }
};

const deleteStudent = async () => {
  try {
    await UserService.deleteStudent(studentData.value.Id_Estudiante);
    students.value = students.value.filter(
      (val) => val.Id_Estudiante !== studentData.value.Id_Estudiante
    );
    deleteStudentDialog.value = false;
    studentData.value = {};

    toast.add({
      severity: "success",
      summary: "Éxito",
      detail: "Estudiante Eliminado",
      life: 3000,
    });
  } catch (error) {
    console.error("Error deleting student:", error);
    toast.add({
      severity: "error",
      summary: "Error",
      detail: error.response?.data?.message || "Error al eliminar estudiante",
      life: 3000,
    });
  }
};

const deleteSelectedStudents = async () => {
  try {
    for (const student of selectedStudents.value) {
      await UserService.deleteStudent(student.Id_Estudiante);
    }

    students.value = students.value.filter(
      (val) => !selectedStudents.value.includes(val)
    );
    deleteStudentsDialog.value = false;
    selectedStudents.value = null;

    toast.add({
      severity: "success",
      summary: "Éxito",
      detail: "Estudiantes Eliminados",
      life: 3000,
    });
  } catch (error) {
    console.error("Error deleting students:", error);
    toast.add({
      severity: "error",
      summary: "Error",
      detail: error.response?.data?.message || "Error al eliminar estudiantes",
      life: 3000,
    });
  }
};

const confirmDeleteStudent = (student) => {
  studentData.value = student;
  deleteStudentDialog.value = true;
};

import Button from "primevue/button";
import Dialog from "primevue/dialog";
import InputText from "primevue/inputtext";
import Dropdown from "primevue/dropdown";
import Column from "primevue/column";
import DataTable from "primevue/datatable";
import Toolbar from "primevue/toolbar";

// Add this missing ref
const deleteStudentsDialog = ref(false);

// Add these missing functions
const confirmDeleteSelected = () => {
  deleteStudentsDialog.value = true;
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
            label="Nuevo Estudiante"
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
            :disabled="!selectedStudents || !selectedStudents.length"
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
        v-model:selection="selectedStudents"
        :value="students"
        dataKey="Id_Estudiante"
        :paginator="true"
        :rows="10"
        :filters="filters"
        paginatorTemplate="FirstPageLink PrevPageLink PageLinks NextPageLink LastPageLink CurrentPageReport RowsPerPageDropdown"
        :rowsPerPageOptions="[5, 10, 25]"
        currentPageReportTemplate="Mostrando {first} a {last} de {totalRecords} estudiantes"
      >
        <template #header>
          <div class="flex flex-wrap gap-2 items-center justify-between">
            <h4 class="m-0">Gestión de Estudiantes</h4>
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
          field="Id_Estudiante"
          header="ID"
          sortable
          style="min-width: 5rem"
        ></Column>
        <Column
          field="Nro_Registro"
          header="Nro. Registro"
          sortable
          style="min-width: 8rem"
        ></Column>
        <Column
          field="Carnet"
          header="Carnet"
          sortable
          style="min-width: 8rem"
        ></Column>
        <Column
          field="Nombre"
          header="Nombre"
          sortable
          style="min-width: 10rem"
        ></Column>
        <Column
          field="Apellido"
          header="Apellido"
          sortable
          style="min-width: 10rem"
        ></Column>
        <Column
          field="Correo"
          header="Correo"
          sortable
          style="min-width: 12rem"
        ></Column>
        <Column
          field="Carrera"
          header="Carrera"
          sortable
          style="min-width: 10rem"
        ></Column>
        <Column :exportable="false" style="min-width: 12rem">
          <template #body="slotProps">
            <Button
              icon="pi pi-pencil"
              outlined
              rounded
              class="mr-2"
              @click="editStudent(slotProps.data)"
              title="Editar estudiante"
            />
            <Button
              icon="pi pi-key"
              outlined
              rounded
              class="mr-2"
              severity="info"
              @click="openCredentialsDialog(slotProps.data)"
              title="Cambiar credenciales"
            />
            <Button
              icon="pi pi-trash"
              outlined
              rounded
              severity="danger"
              @click="confirmDeleteStudent(slotProps.data)"
              title="Eliminar estudiante"
            />
          </template>
        </Column>
      </DataTable>
    </div>

    <!-- Diálogo para crear/editar estudiante -->
    <Dialog
      v-model:visible="userDialog"
      :style="{ width: '450px' }"
      :header="
        studentData.Id_Estudiante ? 'Editar Estudiante' : 'Registrar Estudiante'
      "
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
            :class="{ 'p-invalid': submitted && !studentData.Nro_Registro }"
            class="w-full"
            :disabled="studentData.Id_Estudiante"
          />
          <small
            class="text-red-500"
            v-if="submitted && !studentData.Nro_Registro"
          >
            El número de registro es requerido.
          </small>
        </div>

        <div>
          <label for="carnet" class="block font-bold mb-3">Carnet</label>
          <InputText
            id="carnet"
            v-model="studentData.Carnet"
            required="true"
            :class="{ 'p-invalid': submitted && !studentData.Carnet }"
            class="w-full"
          />
          <small class="text-red-500" v-if="submitted && !studentData.Carnet">
            El carnet es requerido.
          </small>
        </div>

        <div>
          <label for="nombre" class="block font-bold mb-3">Nombre</label>
          <InputText
            id="nombre"
            v-model="studentData.Nombre"
            required="true"
            :class="{ 'p-invalid': submitted && !studentData.Nombre }"
            class="w-full"
          />
          <small class="text-red-500" v-if="submitted && !studentData.Nombre">
            El nombre es requerido.
          </small>
        </div>

        <div>
          <label for="apellido" class="block font-bold mb-3">Apellido</label>
          <InputText
            id="apellido"
            v-model="studentData.Apellido"
            required="true"
            :class="{ 'p-invalid': submitted && !studentData.Apellido }"
            class="w-full"
          />
          <small class="text-red-500" v-if="submitted && !studentData.Apellido">
            El apellido es requerido.
          </small>
        </div>

        <div>
          <label for="correo" class="block font-bold mb-3">Correo</label>
          <InputText
            id="correo"
            v-model="studentData.Correo"
            required="true"
            type="email"
            :class="{ 'p-invalid': submitted && !studentData.Correo }"
            class="w-full"
          />
          <small class="text-red-500" v-if="submitted && !studentData.Correo">
            El correo es requerido y debe ser válido.
          </small>
        </div>

        <div>
          <label for="carrera" class="block font-bold mb-3">Carrera</label>
          <InputText
            id="carrera"
            v-model="studentData.Carrera"
            required="true"
            :class="{ 'p-invalid': submitted && !studentData.Carrera }"
            class="w-full"
          />
          <small class="text-red-500" v-if="submitted && !studentData.Carrera">
            La carrera es requerida.
          </small>
        </div>
      </div>

      <template #footer>
        <Button label="Cancelar" icon="pi pi-times" text @click="hideDialog" />
        <Button label="Guardar" icon="pi pi-check" @click="saveStudent" />
      </template>
    </Dialog>

    <!-- Diálogo para cambiar credenciales -->
    <Dialog
      v-model:visible="credentialsDialog"
      :style="{ width: '450px' }"
      header="Cambiar Credenciales"
      :modal="true"
    >
      <div class="flex flex-col gap-4">
        <div>
          <label for="usuario" class="block font-bold mb-3"
            >Nombre de Usuario</label
          >
          <InputText
            id="usuario"
            v-model="credentials.Usuario"
            class="w-full"
            placeholder="Dejar en blanco para mantener el actual"
          />
        </div>

        <div>
          <label for="password" class="block font-bold mb-3"
            >Nueva Contraseña</label
          >
          <Password
            id="password"
            v-model="credentials.Clave"
            toggleMask
            class="w-full"
            :feedback="false"
          />
        </div>

        <div>
          <label for="confirmPassword" class="block font-bold mb-3"
            >Confirmar Contraseña</label
          >
          <Password
            id="confirmPassword"
            v-model="credentials.Clave_confirmation"
            toggleMask
            class="w-full"
            :feedback="false"
          />
        </div>
      </div>

      <template #footer>
        <Button
          label="Cancelar"
          icon="pi pi-times"
          text
          @click="credentialsDialog = false"
        />
        <Button label="Guardar" icon="pi pi-check" @click="saveCredentials" />
      </template>
    </Dialog>

    <!-- Diálogo para confirmar eliminación de estudiante -->
    <Dialog
      v-model:visible="deleteStudentDialog"
      :style="{ width: '450px' }"
      header="Confirmar"
      :modal="true"
    >
      <div class="confirmation-content">
        <i class="pi pi-exclamation-triangle mr-3" style="font-size: 2rem" />
        <span>¿Está seguro de eliminar este estudiante?</span>
      </div>
      <template #footer>
        <Button
          label="No"
          icon="pi pi-times"
          text
          @click="deleteStudentDialog = false"
        />
        <Button
          label="Sí"
          icon="pi pi-check"
          severity="danger"
          @click="deleteStudent"
        />
      </template>
    </Dialog>

    <!-- Diálogo para confirmar eliminación de múltiples estudiantes -->
    <Dialog
      v-model:visible="deleteStudentsDialog"
      :style="{ width: '450px' }"
      header="Confirmar"
      :modal="true"
    >
      <div class="confirmation-content">
        <i class="pi pi-exclamation-triangle mr-3" style="font-size: 2rem" />
        <span v-if="selectedStudents && selectedStudents.length === 1"
          >¿Está seguro de eliminar el estudiante seleccionado?</span
        >
        <span v-else
          >¿Está seguro de eliminar los
          {{ selectedStudents ? selectedStudents.length : 0 }} estudiantes
          seleccionados?</span
        >
      </div>
      <template #footer>
        <Button
          label="No"
          icon="pi pi-times"
          text
          @click="deleteStudentsDialog = false"
        />
        <Button
          label="Sí"
          icon="pi pi-check"
          severity="danger"
          @click="deleteSelectedStudents"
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
