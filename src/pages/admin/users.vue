<script setup>
import { ref, onMounted } from "vue";
import { useToast } from "primevue/usetoast";
import { UserService } from "@/services/UserService";
import Password from "primevue/password";
import SelectButton from "primevue/selectbutton";
import InputNumber from "primevue/inputnumber";
import Dropdown from "primevue/dropdown";

const loadingCredentials = ref(false);
const loadingEdit = ref(false);
const loadingDelete = ref(false);
const loadingSave = ref(false);
const loadingConfirmDelete = ref(false);

const emailRegex = /^[a-zA-Z0-9._-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,6}$/;
const toast = useToast();
const dt = ref();
const students = ref([]);
const userDialog = ref(false);
const deleteStudentDialog = ref(false);
const selectedStudents = ref();
const submitted = ref(false);
const filters = ref({
  global: { value: null, matchMode: "contains" },
});
const carreras = ref([]);

const studentData = ref({
  Nro_Registro: "",
  CI: "",
  Nombre: "",
  Apellido1: "",
  Apellido2: "",
  Telefonos: [
    {
      numero: null,
    },
  ],
  Correo: "",
  Usuario: "",
  Clave: "",
  Clave_confirmation: "",
  carrera: null,
  Genero: false,
  Id_Rol: "Estudiante",
});

const fetchCarreras = async () => {
  try {
    const response = await UserService.getCarreras();
    carreras.value = response.data.carreras || [];
    console.log("Carreras cargadas:", carreras.value);
  } catch (error) {
    console.error("Error al cargar carreras:", error);
    carreras.value = [];
    toast.add({
      severity: "error",
      summary: "Error",
      detail: "No se pudieron cargar las carreras disponibles",
      life: 3000,
    });
  } finally {
    loadingSave.value = false;
  }
};

onMounted(async () => {
  try {
    await fetchCarreras();
    const token = localStorage.getItem("token");
    if (!token) {
      toast.add({
        severity: "error",
        summary: "Error",
        detail: "Debe iniciar sesión primero",
        life: 3000,
      });
      // Redirigir al login si no hay token
      router.push("/login");
      return;
    }

    // Cambiamos getStudents() por allStudents()
    const response = await UserService.allStudents();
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
    let errorMessage = "Error al cargar estudiantes";

    if (error.response) {
      if (error.response.status === 401 || error.response.status === 403) {
        errorMessage =
          "Sesión expirada o no autorizada. Por favor, inicie sesión nuevamente.";
        // Limpiar el token y redirigir al login
        localStorage.removeItem("token");
        router.push("/login");
      } else {
        errorMessage =
          error.response.data?.message || "Error al cargar estudiantes";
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

const credentialsDialog = ref(false);
const currentStudentId = ref(null);
const credentials = ref({
  Usuario: "",
  Clave: "",
  Clave_confirmation: "",
});

const openCredentialsDialog = (student) => {
  console.log("Student data:", student); // Para depuración
  
  if (!student || !student.persona?.Id_Usuario) {
    toast.add({
      severity: "error",
      summary: "Error",
      detail: "No se pudo obtener el ID del usuario",
      life: 3000,
    });
    return;
  }
  
  currentStudentId.value = student.persona.Id_Usuario;
  credentials.value = {
    Usuario: "",
    Clave: "",
    Clave_confirmation: "",
  };
  credentialsDialog.value = true;
};

const saveCredentials = async () => {
  if (!currentStudentId.value) {
    toast.add({
      severity: "error",
      summary: "Error",
      detail: "ID de usuario no válido",
      life: 3000,
    });
    return;
  }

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

  loadingCredentials.value = true;
  try {
    const updateData = {
      Usuario: credentials.value.Usuario,
      Clave: credentials.value.Clave,
      Clave_confirmation: credentials.value.Clave_confirmation,
      Rol: 'estudiante'
    };

    await UserService.updateUserCredentials(currentStudentId.value, updateData);

    toast.add({
      severity: "success",
      summary: "Éxito",
      detail: "Credenciales actualizadas correctamente",
      life: 3000,
    });

    credentialsDialog.value = false;
  } catch (error) {
    console.error("Error updating credentials:", error);
    let errorMessage = "Error al actualizar credenciales";
    
    if (error.response?.data?.errors) {
      const errors = error.response.data.errors;
      errorMessage = Object.values(errors).flat().join('\n');
    } else if (error.response?.data?.message) {
      errorMessage = error.response.data.message;
    }
    
    toast.add({
      severity: "error",
      summary: "Error",
      detail: errorMessage,
      life: 3000,
    });
  } finally {
    loadingCredentials.value = false;
  }
};

const openNew = () => {
  studentData.value = {
    Nro_Registro: "",
    CI: "",
    Nombre: "",
    Apellido1: "",
    Apellido2: "",
    Telefonos: [
      {
        numero: null,
      },
    ],
    Correo: "",
    Usuario: "",
    Clave: "",
    Clave_confirmation: "",
    carrera: null,
    Genero: false,
    Id_Rol: "Estudiante",
  };
  submitted.value = false;
  userDialog.value = true;
};

const editStudent = (student) => {
  studentData.value = {
    Id_Estudiante: student.Id_Estudiante,
    Nro_Registro: student.Nro_Registro,
    CI: student.persona?.CI || "",
    Nombre: student.persona?.Nombre || "",
    Apellido1: student.persona?.Apellido1 || "",
    Apellido2: student.persona?.Apellido2 || "",
    Telefonos: student.persona?.telefonos || [{ numero: null }],
    Correo: student.persona?.Correo || "",
    carrera: student.carreras?.[0]?.Id_Carrera,
    Genero: student.Genero,
    Id_Rol: "Estudiante"
  };
  userDialog.value = true;
};

const saveStudent = async () => {
  submitted.value = true;
  loadingSave.value = true;

  // Validaciones existentes
  if (
    !studentData.value.Nro_Registro ||
    !studentData.value.Nombre ||
    !studentData.value.Apellido1 ||
    !studentData.value.CI ||
    !studentData.value.Telefonos.length ||
    !studentData.value.Correo ||
    !studentData.value.carrera
  ) {
    toast.add({
      severity: "error",
      summary: "Error",
      detail: "Por favor complete todos los campos obligatorios",
      life: 3000,
    });
    return;
  }

  if (!emailRegex.test(studentData.value.Correo)) {
    toast.add({
      severity: "error",
      summary: "Error",
      detail: "El formato del correo electrónico no es válido",
      life: 3000,
    });
    return;
  }

  try {
    const studentFormData = {
      Nro_Registro: studentData.value.Nro_Registro,
      CI: studentData.value.CI,
      Nombre: studentData.value.Nombre,
      Apellido1: studentData.value.Apellido1,
      Apellido2: studentData.value.Apellido2 || null,
      Genero: studentData.value.Genero,
      telefonos: studentData.value.Telefonos.map((tel) => tel.numero),
      Correo: studentData.value.Correo,
      Id_Carrera: studentData.value.carrera,
    };

    if (studentData.value.Id_Estudiante) {
      // Si tiene ID, es una actualización
      await UserService.updateStudent(studentData.value.Id_Estudiante, studentFormData);
      toast.add({
        severity: "success",
        summary: "Éxito",
        detail: "Estudiante actualizado correctamente",
        life: 3000,
      });
    } else {
      // Si no tiene ID, es una creación
      studentFormData.Usuario = studentData.value.Usuario;
      studentFormData.Clave = studentData.value.Clave;
      studentFormData.Clave_confirmation = studentData.value.Clave_confirmation;
      studentFormData.Id_Rol = "Estudiante";
      
      await UserService.createStudent(studentFormData);
      toast.add({
        severity: "success",
        summary: "Éxito",
        detail: "Estudiante registrado correctamente",
        life: 3000,
      });
    }

    userDialog.value = false;
    const response = await UserService.allStudents();
    students.value = Array.isArray(response.data)
      ? response.data
      : response.data.students || [];
  } catch (error) {
    console.error("Error:", error);
    let errorMessage = studentData.value.Id_Estudiante 
      ? "Error al actualizar estudiante"
      : "Error al registrar estudiante";

    if (error.response) {
      if (error.response.data.message) {
        errorMessage = error.response.data.message;
      } else if (error.response.data.error) {
        errorMessage = error.response.data.error;
      } else if (error.response.status === 409) {
        errorMessage = "Ya existe un estudiante con ese número de registro o CI";
      }
    }

    toast.add({
      severity: "error",
      summary: "Error",
      detail: errorMessage,
      life: 5000,
    });
  } finally {
    loadingSave.value = false;
  }
};

const deleteStudent = async () => {
  try {
    loadingConfirmDelete.value = true;
    
    if (!studentData.value?.Id_Estudiante) {
      toast.add({
        severity: "error",
        summary: "Error",
        detail: "No se pudo obtener el ID del estudiante",
        life: 3000,
      });
      return;
    }

    console.log("Datos del estudiante a eliminar:", studentData.value);
    
    const response = await UserService.deleteStudent(studentData.value.Id_Estudiante);
    
    // Actualizar la lista de estudiantes después de eliminar
    const updatedResponse = await UserService.allStudents();
    students.value = Array.isArray(updatedResponse.data)
      ? updatedResponse.data
      : updatedResponse.data.students || [];
    
    deleteStudentDialog.value = false;
    studentData.value = {};
    
    toast.add({
      severity: "success",
      summary: "Éxito",
      detail: response.data?.message || "Estudiante eliminado correctamente",
      life: 3000,
    });
  } catch (error) {
    console.error("Error completo al eliminar estudiante:", error);
    let errorMessage = "Error al eliminar estudiante";
    
    if (error.response) {
      console.error("Detalles del error del servidor:", error.response.data);
      if (error.response.status === 404) {
        errorMessage = "No se encontró el estudiante";
      } else if (error.response.status === 500) {
        errorMessage = error.response.data?.error || 
                      error.response.data?.message || 
                      "Error interno del servidor al eliminar el estudiante";
      }
    }
    
    toast.add({
      severity: "error",
      summary: "Error",
      detail: errorMessage,
      life: 3000,
    });
  } finally {
    loadingConfirmDelete.value = false;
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
  } finally {
    loadingSave.value = false;
  }
};

const confirmDeleteStudent = (student) => {
  studentData.value = student;
  deleteStudentDialog.value = true;
};

import Button from "primevue/button";
import Dialog from "primevue/dialog";
import InputText from "primevue/inputtext";
import Column from "primevue/column";
import DataTable from "primevue/datatable";
import Toolbar from "primevue/toolbar";

const deleteStudentsDialog = ref(false);

const confirmDeleteSelected = () => {
  deleteStudentsDialog.value = true;
};

const exportCSV = () => {
  dt.value.exportCSV();
};
const addPhone = () => {
  studentData.value.Telefonos.push({
    numero: null,
  });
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
        <Column field="persona.CI" header="CI" sortable style="min-width: 8rem">
          <template #body="slotProps">
            {{ slotProps.data.Id_Persona ? slotProps.data.persona?.CI : "" }}
          </template>
        </Column>
        <Column
          field="persona.Nombre"
          header="Nombre"
          sortable
          style="min-width: 10rem"
        >
          <template #body="slotProps">
            {{
              slotProps.data.Id_Persona ? slotProps.data.persona?.Nombre : ""
            }}
          </template>
        </Column>
        <Column
          field="persona.Apellido1"
          header="Primer Apellido"
          sortable
          style="min-width: 10rem"
        >
          <template #body="slotProps">
            {{
              slotProps.data.Id_Persona ? slotProps.data.persona?.Apellido1 : ""
            }}
          </template>
        </Column>
        <Column
          field="persona.Apellido2"
          header="Segundo Apellido"
          sortable
          style="min-width: 10rem"
        >
          <template #body="slotProps">
            {{
              slotProps.data.Id_Persona ? slotProps.data.persona?.Apellido2 : ""
            }}
          </template>
        </Column>
        <Column header="Teléfonos" style="min-width: 12rem">
          <template #body="slotProps">
            {{
              slotProps.data.Id_Persona
                ? slotProps.data.persona?.telefonos
                    ?.map((tel) => tel.numero)
                    .join(", ")
                : ""
            }}
          </template>
        </Column>
        <Column
          field="persona.Correo"
          header="Correo"
          sortable
          style="min-width: 12rem"
        >
          <template #body="slotProps">
            {{
              slotProps.data.Id_Persona ? slotProps.data.persona?.Correo : ""
            }}
          </template>
        </Column>
        <Column
          field="carreras"
          header="Carrera"
          sortable
          style="min-width: 10rem"
        >
          <template #body="slotProps">
            {{
              slotProps.data?.carreras
                ?.map((carrera) => carrera.Nombre)
                .join(", ") || ""
            }}
          </template>
        </Column>
        <Column :exportable="false" style="min-width: 12rem">
          <template #body="slotProps">
            <Button
              icon="pi pi-pencil"
              outlined
              rounded
              class="mr-2"
              @click="editStudent(slotProps.data)"
              :loading="loadingEdit"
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
              :loading="loadingDelete"
              title="Eliminar estudiante"
            />
          </template>
        </Column>
      </DataTable>
    </div>

    <Dialog
      v-model:visible="userDialog"
      :style="{ width: '500px', margin: '0 auto' }"
      :header="
        studentData.Id_Estudiante ? 'Editar Estudiante' : 'Registrar Estudiante'
      "
      :modal="true"
      class="p-fluid"
    >
      <div class="flex flex-col gap-4 p-4">
        <!-- Número de Registro -->
        <div class="field">
          <label for="nroRegistro" class="block font-bold mb-2 text-lg"
            >Número de Registro*</label
          >
          <InputText
            id="nroRegistro"
            v-model="studentData.Nro_Registro"
            required="true"
            :class="{ 'p-invalid': submitted && !studentData.Nro_Registro }"
            maxlength="100"
            class="w-full p-inputtext-lg"
          />
          <small
            class="text-red-500 block mt-1"
            v-if="submitted && !studentData.Nro_Registro"
          >
            El número de registro es requerido.
          </small>
        </div>

        <!-- CI -->
        <div class="field">
          <label for="ci" class="block font-bold mb-2 text-lg">CI*</label>
          <InputNumber
            id="ci"
            v-model="studentData.CI"
            required="true"
            :useGrouping="false"
            :class="{ 'p-invalid': submitted && !studentData.CI }"
            class="w-full p-inputtext-lg"
          />
          <small
            class="text-red-500 block mt-1"
            v-if="submitted && !studentData.CI"
          >
            El CI es requerido.
          </small>
        </div>

        <!-- Nombre -->
        <div class="field">
          <label for="nombre" class="block font-bold mb-2 text-lg"
            >Nombre*</label
          >
          <InputText
            id="nombre"
            v-model="studentData.Nombre"
            required="true"
            :class="{ 'p-invalid': submitted && !studentData.Nombre }"
            maxlength="100"
            class="w-full p-inputtext-lg"
          />
          <small
            class="text-red-500 block mt-1"
            v-if="submitted && !studentData.Nombre"
          >
            El nombre es requerido.
          </small>
        </div>

        <!-- Primer Apellido -->
        <div class="field">
          <label for="apellido1" class="block font-bold mb-2 text-lg"
            >Primer Apellido*</label
          >
          <InputText
            id="apellido1"
            v-model="studentData.Apellido1"
            required="true"
            :class="{ 'p-invalid': submitted && !studentData.Apellido1 }"
            maxlength="100"
            class="w-full p-inputtext-lg"
          />
          <small
            class="text-red-500 block mt-1"
            v-if="submitted && !studentData.Apellido1"
          >
            El primer apellido es requerido.
          </small>
        </div>

        <!-- Segundo Apellido (Opcional) -->
        <div class="field">
          <label for="apellido2" class="block font-bold mb-2 text-lg"
            >Segundo Apellido</label
          >
          <InputText
            id="apellido2"
            v-model="studentData.Apellido2"
            maxlength="100"
            class="w-full p-inputtext-lg"
          />
        </div>

        <!-- Teléfonos -->
        <div class="field">
          <label class="block font-bold mb-2 text-lg">Teléfonos*</label>
          <div
            v-for="(telefono, index) in studentData.Telefonos"
            :key="index"
            class="flex gap-2 mb-2"
          >
            <InputNumber
              v-model="telefono.numero"
              placeholder="Número de teléfono"
              :minlength="7"
              :maxlength="15"
              required="true"
              :useGrouping="false"
              class="w-full p-inputtext-lg"
            />
            <Button
              icon="pi pi-trash"
              severity="danger"
              @click="studentData.Telefonos.splice(index, 1)"
              v-if="studentData.Telefonos.length > 1"
              class="p-button-lg"
            />
          </div>
          <Button
            label="Agregar teléfono"
            icon="pi pi-plus"
            type="button"
            @click="addPhone"
            class="mt-2 p-button-secondary p-button-lg"
          />
          <small
            class="text-red-500 block mt-1"
            v-if="submitted && studentData.Telefonos.length === 0"
          >
            Al menos un teléfono es requerido.
          </small>
        </div>

        <!-- Correo Electrónico -->
        <div class="field">
          <label for="correo" class="block font-bold mb-2 text-lg"
            >Correo Electrónico*</label
          >
          <InputText
            id="correo"
            v-model="studentData.Correo"
            type="email"
            required="true"
            maxlength="100"
            class="w-full p-inputtext-lg"
          />
        </div>
        <!-- Carreras -->
        <div class="field">
          <label for="carrera" class="block font-bold mb-2 text-lg"
            >Carrera*</label
          >
          <Dropdown
            id="carrera"
            v-model="studentData.carrera"
            :options="carreras"
            optionLabel="Nombre"
            optionValue="Id_Carrera"
            placeholder="Seleccione una carrera"
            class="w-full p-inputtext-lg"
            :class="{ 'p-invalid': submitted && !studentData.carrera }"
          />
          <small
            class="text-red-500 block mt-1"
            v-if="submitted && !studentData.carrera"
          >
            Debe seleccionar una carrera.
          </small>
        </div>
        <!-- Género (Opcional) -->
        <div class="field">
          <label for="genero" class="block font-bold mb-2 text-lg"
            >Género</label
          >
          <SelectButton
            v-model="studentData.Genero"
            :options="[
              { label: 'Masculino', value: true },
              { label: 'Femenino', value: false },
            ]"
            optionLabel="label"
            optionValue="value"
            class="w-full"
          />
        </div>
      </div>

      <template #footer>
        <div class="flex justify-end gap-2">
          <Button
            label="Cancelar"
            icon="pi pi-times"
            outlined
            @click="hideDialog"
            :disabled="loadingSave"
            class="p-button-lg"
          />
          <Button
            label="Guardar"
            icon="pi pi-check"
            @click="saveStudent"
            :loading="loadingSave"
            class="p-button-lg"
          />
        </div>
      </template>
    </Dialog>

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
          outlined
          @click="credentialsDialog = false"
          :disabled="loadingCredentials"
        />
        <Button
          label="Guardar"
          icon="pi pi-check"
          @click="saveCredentials"
          :loading="loadingCredentials"
        />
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
        <span v-if="studentData">¿Está seguro que desea eliminar a <b>{{ studentData.Nombre }}</b>?</span>
      </div>
      <template #footer>
        <Button
          label="No"
          icon="pi pi-times"
          outlined
          @click="deleteStudentDialog = false"
          :disabled="loadingConfirmDelete"
        />
        <Button
          label="Sí"
          icon="pi pi-check"
          severity="danger"
          @click="deleteStudent"
          :loading="loadingConfirmDelete"
        />
      </template>
    </Dialog>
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
