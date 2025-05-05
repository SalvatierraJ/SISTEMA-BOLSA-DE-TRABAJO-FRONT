<script setup>
import { onMounted, ref } from "vue";
import { useToast } from "primevue/usetoast";
import { FilterMatchMode } from "@primevue/core/api";
import { useEmpresaStore } from "@/stores/companiesStore";
import InputSwitch from "primevue/inputswitch";
import Password from "primevue/password";

const toast = useToast();
const dt = ref();
const empresas = useEmpresaStore();
const empresaDialog = ref(false);
const deleteEmpresaDialog = ref(false);
const deleteEmpresasDialog = ref(false);
const credencialesDialog = ref(false);
const empresa = ref({});
const credenciales = ref({
  Usuario: "",
  Clave: "",
  Estado: "Activo",
});
const selectedEmpresas = ref();
const submitted = ref(false);
const isEditMode = ref(false);
const companyCopy = ref({});
const loading = ref(false);
const sector = ref({});
const filters = ref({
  global: { value: null, matchMode: FilterMatchMode.CONTAINS },
});
const filteredSectors = ref([]);

onMounted(async () => {
  try {
    await empresas.fetchEmpresas();
    await empresas.fetchSector();
    console.log("Empresas cargadas:", empresas.empresas);
  } catch (error) {
    console.error("Error al cargar empresas:", error);
    toast.add({
      severity: "error",
      summary: "Error",
      detail: "No se pudieron cargar las empresas",
      life: 3000,
    });
  }
});

function openNew() {
  empresa.value = {
    telefonos: [{ numero: "" }],
    sector: null,
    Descripcion: "",
    Redes_Sociales: "",
  };
  isEditMode.value = false;
  submitted.value = false;
  empresaDialog.value = true;
}

function editEmpresa(emp) {
  empresa.value = {
    ...emp,
    telefonos: emp.telefonos?.length ? emp.telefonos : [{ numero: "" }],
    sector: emp.sector || null,
  };
  companyCopy.value = { ...emp };

  if (emp.usuario?.multimedia && emp.usuario.multimedia.length > 0) {
    empresa.value.logoPreview = emp.usuario.multimedia[0].Nombre;
  }

  isEditMode.value = true;
  empresaDialog.value = true;
}

function hideDialog() {
  empresaDialog.value = false;
  submitted.value = false;
}

function addTelefono() {
  if (!empresa.value.telefonos) {
    empresa.value.telefonos = [];
  }
  empresa.value.telefonos.push({ numero: "" });
}

function removeTelefono(index) {
  if (empresa.value.telefonos && empresa.value.telefonos.length > 1) {
    const telefono = empresa.value.telefonos[index];
    if (telefono.Id_Telefono) {
      loading.value = true;
      empresas
        .deletePhone(empresa.value.Id_Empresa, telefono.Id_Telefono)
        .then(() => {
          empresa.value.telefonos.splice(index, 1);
          toast.add({
            severity: "success",
            summary: "Correcto",
            detail: "Teléfono eliminado correctamente",
            life: 3000,
          });
        })
        .catch((error) => {
          console.error("Error al eliminar teléfono:", error);
          toast.add({
            severity: "error",
            summary: "Error",
            detail: "No se pudo eliminar el teléfono",
            life: 3000,
          });
        })
        .finally(() => {
          loading.value = false;
        });
    } else {
      empresa.value.telefonos.splice(index, 1);
    }
  }
}

async function saveEmpresa() {
  submitted.value = true;
  loading.value = true;

  if (empresa.value.Nombre?.trim()) {
    const formData = new FormData();
    formData.append("Nombre", empresa.value.Nombre);
    formData.append("Id_Sector", empresa.value.sector?.Id_Sector ?? "");
    formData.append("Correo", empresa.value.Correo ?? "");
    formData.append("Direccion", empresa.value.Direccion ?? "");
    formData.append("Direccion_Web", empresa.value.Direccion_Web ?? "");
    formData.append("Descripcion", empresa.value.Descripcion ?? "");
    formData.append("Redes_Sociales", empresa.value.Redes_Sociales ?? "");

    const telefonosArray = empresa.value.telefonos
      .filter((telefono) => telefono.numero && telefono.numero.trim() !== "")
      .map((telefono) => telefono.numero);
    telefonosArray.forEach((numero, index) => {
      formData.append(`telefonos[${index}]`, numero);
    });

    if (empresa.value.logoFile) {
      formData.append("imagen", empresa.value.logoFile);
    }
    try {
      if (isEditMode.value) {
        const formData = new FormData();
        formData.append("_method", "PUT");

        Object.entries(empresa.value).forEach(([key, value]) => {
          if (key === "logoFile" && value) {
            formData.append("imagen", value);
          } else if (key === "telefonos") {
            const telefonosArray = value
              .filter(
                (telefono) => telefono.numero && telefono.numero.trim() !== ""
              )
              .map((telefono) => telefono.numero);
            telefonosArray.forEach((numero, index) => {
              formData.append(`telefonos[${index}]`, numero);
            });
          } else if (key === "sector") {
            formData.append("Id_Sector", value?.Id_Sector ?? "");
          } else if (companyCopy.value[key] !== value) {
            formData.append(key, value ?? "");
          }
        });

        await empresas.updateEmpresa(empresa.value.Id_Empresa, formData);
        await empresas.fetchEmpresas();
        toast.add({
          severity: "success",
          summary: "Actualizada",
          detail: "Empresa actualizada correctamente",
          life: 3000,
        });
      } else {
        await empresas.addEmpresa(formData);
        await empresas.fetchEmpresas();
        toast.add({
          severity: "success",
          summary: "Registrada",
          detail: "Empresa registrada correctamente",
          life: 3000,
        });
      }

      empresaDialog.value = false;
      empresa.value = {};
      isEditMode.value = false;
    } catch (error) {
      console.error("Error al guardar empresa:", error);
      toast.add({
        severity: "error",
        summary: "Error",
        detail: "No se pudo guardar la empresa" + error,
        life: 4000,
      });
    } finally {
      loading.value = false;
    }
  } else {
    loading.value = false;
  }
}

function confirmDeleteEmpresa(emp) {
  empresa.value = emp;
  deleteEmpresaDialog.value = true;
}

async function deleteEmpresa() {
  loading.value = true;
  try {
    await empresas.deleteCompany(empresa.value.Id_Empresa);
    await empresas.fetchEmpresas();
    deleteEmpresaDialog.value = false;
    empresa.value = {};
    toast.add({
      severity: "success",
      summary: "Correcto",
      detail: "Empresa eliminada correctamente",
      life: 3000,
    });
  } catch (error) {
    console.error("Error al eliminar empresa:", error);
    toast.add({
      severity: "error",
      summary: "Error",
      detail: "No se pudo eliminar la empresa",
      life: 3000,
    });
  } finally {
    loading.value = false;
  }
}

function confirmDeleteSelected() {
  deleteEmpresasDialog.value = true;
}

async function deleteSelectedEmpresas() {
  loading.value = true;
  try {
    for (const empresa of selectedEmpresas.value) {
      await empresas.deleteCompany(empresa.Id_Empresa);
    }
    await empresas.fetchEmpresas();
    deleteEmpresasDialog.value = false;
    selectedEmpresas.value = null;
    toast.add({
      severity: "success",
      summary: "Correcto",
      detail: "Empresas eliminadas correctamente",
      life: 3000,
    });
  } catch (error) {
    console.error("Error al eliminar empresas:", error);
    toast.add({
      severity: "error",
      summary: "Error",
      detail: "No se pudieron eliminar las empresas",
      life: 3000,
    });
  } finally {
    loading.value = false;
  }
}

function findIndexById(id) {
  return empresas.value.findIndex((emp) => emp.id === id);
}

function exportCSV() {
  dt.value.exportCSV();
}
const fileInput = ref(null);

function triggerFileInput() {
  fileInput.value?.click();
}

function handleImageUpload(event) {
  const file = event.target.files[0];
  if (file && (file.type === "image/png" || file.type === "image/jpeg")) {
    empresa.value.logoFile = file;
    empresa.value.logoPreview = URL.createObjectURL(file);
  } else {
    toast.add({
      severity: "warn",
      summary: "Archivo inválido",
      detail: "Solo se permiten imágenes PNG o JPG",
      life: 3000,
    });
  }
}

function removeLogo(id) {
  if (isEditMode.value) {
    empresas.deleteImageCompany(id);
    toast.add({
      severity: "success",
      summary: "Correcto",
      detail: "Imagen eliminada",
      life: 3000,
    });
  }
  empresa.value.logoFile = null;
  empresa.value.logoPreview = null;
  if (fileInput.value) fileInput.value.value = "";
}

function getLogo(empresa) {
  //if (empresa.usuario?.multimedia && empresa.usuario?.multimedia?.length > 0) {
  if (empresa?.usuario?.multimedia?.length > 0) {
    return empresa.usuario.multimedia[0].Nombre;
  }
  return "https://via.placeholder.com/64";
}

function searchSector(event) {
  const query = event.query.toLowerCase();
  filteredSectors.value = empresas.sector.filter((sector) =>
    sector.Nombre.toLowerCase().includes(query)
  );
}

function editCredenciales(emp) {
  empresa.value = emp;
  credenciales.value = {
    Usuario: emp.usuario?.Usuario || "",
    Clave: "",
    Estado: emp.usuario?.Estado || "Inactivo",
  };
  credencialesDialog.value = true;
}

async function saveCredenciales() {
  loading.value = true;
  try {
    const formData = new FormData();
    formData.append("_method", "PUT");

    formData.append("Usuario", credenciales.value.Usuario || "");
    if (credenciales.value.Clave) {
      formData.append("Clave", credenciales.value.Clave);
    }
    formData.append("Estado", credenciales.value.Estado || "Inactivo");
    console.log("Datos a enviar:", {
      Usuario: credenciales.value.Usuario,
      Clave: credenciales.value.Clave,
      Estado: credenciales.value.Estado,
    });

    await empresas.updateCredenciales(empresa.value.Id_Empresa, formData);
    await empresas.fetchEmpresas();
    toast.add({
      severity: "success",
      summary: "Actualizadas",
      detail: "Credenciales actualizadas correctamente",
      life: 3000,
    });
    credencialesDialog.value = false;
  } catch (error) {
    console.error("Error al actualizar credenciales:", error);
    toast.add({
      severity: "error",
      summary: "Error",
      detail: "No se pudieron actualizar las credenciales",
      life: 3000,
    });
  } finally {
    loading.value = false;
  }
}

function toggleCompanyStatus(emp) {
  loading.value = true;
  empresas
    .toggleCompanyStatus(emp.Id_Empresa)
    .then(() => {
      empresas.fetchEmpresas();
      toast.add({
        severity: "success",
        summary: "Correcto",
        detail: `Estado del usuario ${
          emp.usuario?.Estado === "Activo" ? "desactivado" : "activado"
        } correctamente`,
        life: 3000,
      });
    })
    .catch((error) => {
      console.error("Error al cambiar estado:", error);
      toast.add({
        severity: "error",
        summary: "Error",
        detail: "No se pudo cambiar el estado del usuario",
        life: 3000,
      });
    })
    .finally(() => {
      loading.value = false;
    });
}
</script>

<template>
  <div class="card">
    <Toolbar class="mb-4">
      <template #start>
        <Button
          label="Nueva Empresa"
          icon="pi pi-plus"
          @click="openNew"
          class="mr-2"
        />
        <Button
          label="Eliminar"
          icon="pi pi-trash"
          @click="confirmDeleteSelected"
          :disabled="!selectedEmpresas || !selectedEmpresas.length"
        />
      </template>
      <template #end>
        <Button label="Exportar" icon="pi pi-upload" @click="exportCSV" />
      </template>
    </Toolbar>

    <DataTable
      ref="dt"
      v-model:selection="selectedEmpresas"
      :value="empresas.empresas"
      dataKey="Id_Empresa"
      :paginator="true"
      :rows="10"
      :filters="filters"
      currentPageReportTemplate="Mostrando {first} a {last} de {totalRecords} empresas"
    >
      <template #header>
        <div class="flex justify-between items-center">
          <h4 class="m-0">Gestión de Empresas</h4>
          <span class="p-input-icon-left">
            <i class="pi pi-search mr-1" />

            <InputText
              v-model="filters['global'].value"
              placeholder="Buscar..."
            />
          </span>
        </div>
      </template>

      <Column selectionMode="multiple" style="width: 3rem" />
      <Column field="Id_Empresa" header="ID Empresa" sortable />
      <Column field="Nombre" header="Nombre" sortable />
      <Column header="Sector" sortable>
        <template #body="slotProps">
          {{ slotProps.data.sector?.Nombre || "Sin sector" }}
        </template>
      </Column>
      <Column header="Teléfonos">
        <template #body="slotProps">
          <div v-if="slotProps.data.telefonos?.length">
            <div
              v-for="(telefono, index) in slotProps.data.telefonos"
              :key="index"
            >
              {{ telefono.numero }}
            </div>
          </div>
          <span v-else>Sin teléfonos</span>
        </template>
      </Column>
      <Column header="Logo">
        <template #body="slotProps">
          <img
            :src="getLogo(slotProps.data)"
            alt="Logo"
            class="rounded"
            style="width: 64px"
          />
        </template>
      </Column>
      <Column field="Correo" header="Correo" />
      <Column field="Direccion" header="Dirección" />
      <Column field="Direccion_Web" header="Web" />

      <Column :exportable="false">
        <template #body="slotProps">
          <div class="flex gap-2">
            <Button
              icon="pi pi-user-edit"
              outlined
              rounded
              class="p-button-info"
              @click="editCredenciales(slotProps.data)"
              v-tooltip.top="'Editar credenciales'"
            />
            <Button
              icon="pi pi-pencil"
              outlined
              rounded
              class="p-button-primary"
              @click="editEmpresa(slotProps.data)"
              v-tooltip.top="'Editar empresa'"
            />
            <Button
              icon="pi pi-trash"
              outlined
              rounded
              severity="danger"
              @click="confirmDeleteEmpresa(slotProps.data)"
              v-tooltip.top="'Eliminar empresa'"
            />
          </div>
        </template>
      </Column>
    </DataTable>

    <!-- Diálogo Crear / Editar -->
    <Dialog
      v-model:visible="empresaDialog"
      :header="isEditMode ? 'Editar Empresa' : 'Nueva Empresa'"
      :modal="true"
      :style="{ width: '600px' }"
      :closable="!loading"
      class="p-dialog-sm"
    >
      <div class="grid grid-cols-1 gap-6">
        <!-- Sección de Información Básica -->
        <div class="bg-gray-50 p-4 rounded-lg">
          <h3 class="text-lg font-semibold text-gray-700 mb-4">
            Información Básica
          </h3>
          <div class="grid grid-cols-1 gap-4">
            <div>
              <label class="block text-sm font-medium text-gray-700 mb-1"
                >Nombre</label
              >
              <InputText
                v-model="empresa.Nombre"
                class="w-full"
                :class="{ 'p-invalid': submitted && !empresa.Nombre }"
                placeholder="Ingrese el nombre de la empresa"
              />
              <small v-if="submitted && !empresa.Nombre" class="text-red-500"
                >Nombre requerido</small
              >
            </div>

            <div>
              <label class="block text-sm font-medium text-gray-700 mb-1"
                >Descripción</label
              >
              <Textarea
                v-model="empresa.Descripcion"
                rows="4"
                class="w-full"
                placeholder="Ingrese una descripción de la empresa"
              />
            </div>

            <div>
              <label class="block text-sm font-medium text-gray-700 mb-1"
                >Redes Sociales</label
              >
              <InputText
                v-model="empresa.Redes_Sociales"
                class="w-full"
                placeholder="Enlaces a redes sociales (Facebook, Twitter, LinkedIn, etc.)"
              />
            </div>

            <div>
              <label class="block text-sm font-medium text-gray-700 mb-1"
                >Sector</label
              >
              <AutoComplete
                v-model="empresa.sector"
                :suggestions="filteredSectors"
                @complete="searchSector"
                field="Nombre"
                class="w-full"
                placeholder="Buscar sector..."
                optionLabel="Nombre"
              />
            </div>
          </div>
        </div>

        <!-- Sección de Contacto -->
        <div class="bg-gray-50 p-4 rounded-lg">
          <h3 class="text-lg font-semibold text-gray-700 mb-4">
            Información de Contacto
          </h3>
          <div class="grid grid-cols-1 gap-4">
            <div>
              <label class="block text-sm font-medium text-gray-700 mb-1"
                >Correo Electrónico</label
              >
              <InputText
                v-model="empresa.Correo"
                class="w-full"
                placeholder="ejemplo@empresa.com"
              />
            </div>

            <div>
              <label class="block text-sm font-medium text-gray-700 mb-1"
                >Dirección</label
              >
              <InputText
                v-model="empresa.Direccion"
                class="w-full"
                placeholder="Ingrese la dirección"
              />
            </div>

            <div>
              <label class="block text-sm font-medium text-gray-700 mb-1"
                >Sitio Web</label
              >
              <InputText
                v-model="empresa.Direccion_Web"
                class="w-full"
                placeholder="www.empresa.com"
              />
            </div>

            <div class="space-y-2">
              <div class="flex justify-between items-center">
                <label class="block text-sm font-medium text-gray-700"
                  >Teléfonos</label
                >
                <Button
                  icon="pi pi-plus"
                  @click="addTelefono"
                  class="p-button-rounded p-button-sm p-button-success"
                  v-tooltip.top="'Agregar teléfono'"
                />
              </div>
              <div
                v-for="(telefono, index) in empresa.telefonos"
                :key="index"
                class="flex gap-2 items-center"
              >
                <InputText
                  v-model="telefono.numero"
                  class="w-full"
                  :placeholder="'Teléfono ' + (index + 1)"
                />
                <Button
                  icon="pi pi-times"
                  @click="removeTelefono(index)"
                  class="p-button-rounded p-button-danger p-button-sm"
                  :disabled="empresa.telefonos.length === 1"
                  :loading="loading"
                  v-tooltip.top="'Eliminar teléfono'"
                />
              </div>
            </div>
          </div>
        </div>

        <!-- Sección de Logo -->
        <div class="bg-gray-50 p-4 rounded-lg">
          <h3 class="text-lg font-semibold text-gray-700 mb-4">
            Logo de la Empresa
          </h3>
          <div
            class="border-2 border-dashed border-gray-300 rounded-lg p-6 flex flex-col items-center justify-center text-center cursor-pointer hover:border-blue-400 transition-colors"
            @click="triggerFileInput"
          >
            <i class="pi pi-image text-4xl mb-2 text-gray-400" />
            <span class="text-gray-600 font-medium"
              >Haz clic aquí para seleccionar una imagen</span
            >
            <small class="text-gray-400 mt-1"
              >Formatos permitidos: .png, .jpg</small
            >
            <input
              type="file"
              ref="fileInput"
              accept="image/png, image/jpeg"
              @change="handleImageUpload"
              class="hidden"
            />
          </div>

          <div
            v-if="empresa.logoPreview"
            class="mt-4 flex flex-col items-center gap-2"
          >
            <img
              :src="empresa.logoPreview"
              alt="Vista previa del logo"
              class="rounded-lg shadow-md border border-gray-300"
              style="max-width: 150px; max-height: 150px"
            />
            <Button
              label="Eliminar imagen"
              icon="pi pi-times"
              severity="danger"
              size="small"
              @click="removeLogo(empresa.Id_Empresa)"
            />
          </div>
        </div>
      </div>

      <template #footer>
        <div class="flex justify-end gap-2">
          <Button
            label="Cancelar"
            icon="pi pi-times"
            text
            @click="hideDialog"
            :disabled="loading"
          />
          <Button
            label="Guardar"
            icon="pi pi-check"
            @click="saveEmpresa"
            :loading="loading"
            class="p-button-success"
          />
        </div>
      </template>
    </Dialog>

    <!-- Diálogo Confirmar Eliminación Individual -->
    <Dialog
      v-model:visible="deleteEmpresaDialog"
      header="Confirmar"
      :modal="true"
      :style="{ width: '400px' }"
      :closable="!loading"
    >
      <span
        >¿Estás seguro de eliminar <b>{{ empresa.Nombre }}</b
        >?</span
      >
      <template #footer>
        <Button
          label="No"
          icon="pi pi-times"
          text
          @click="deleteEmpresaDialog = false"
          :disabled="loading"
        />
        <Button
          label="Sí"
          icon="pi pi-check"
          @click="deleteEmpresa"
          :loading="loading"
        />
      </template>
    </Dialog>

    <!-- Diálogo Confirmar Eliminación Múltiple -->
    <Dialog
      v-model:visible="deleteEmpresasDialog"
      header="Confirmar"
      :modal="true"
      :style="{ width: '400px' }"
      :closable="!loading"
    >
      <span>¿Estás seguro de eliminar las empresas seleccionadas?</span>
      <template #footer>
        <Button
          label="No"
          icon="pi pi-times"
          text
          @click="deleteEmpresasDialog = false"
          :disabled="loading"
        />
        <Button
          label="Sí"
          icon="pi pi-check"
          text
          @click="deleteSelectedEmpresas"
          :loading="loading"
        />
      </template>
    </Dialog>

    <!-- Diálogo de Credenciales -->
    <Dialog
      v-model:visible="credencialesDialog"
      header="Editar Credenciales"
      :modal="true"
      :style="{ width: '450px' }"
      :closable="!loading"
      class="p-dialog-sm"
    >
      <div class="grid grid-cols-1 gap-4">
        <div>
          <label class="block text-sm font-medium text-gray-700 mb-1"
            >Usuario</label
          >
          <InputText
            v-model="credenciales.Usuario"
            class="w-full"
            placeholder="Nombre de usuario"
          />
        </div>

        <div>
          <label class="block text-sm font-medium text-gray-700 mb-1"
            >Contraseña</label
          >
          <Password
            v-model="credenciales.Clave"
            class="w-full"
            placeholder="Dejar vacío para mantener la actual"
            :feedback="false"
            toggleMask
          />
        </div>

        <div
          class="flex items-center justify-between p-4 bg-gray-50 rounded-lg"
        >
          <div>
            <label class="block text-sm font-medium text-gray-700 mb-1"
              >Estado del Usuario</label
            >
            <span
              class="text-sm"
              :class="{
                'text-green-600': credenciales.Estado === 'Activo',
                'text-red-600': credenciales.Estado === 'Inactivo',
              }"
            >
              {{ credenciales.Estado }}
            </span>
          </div>
          <InputSwitch
            v-model="credenciales.Estado"
            trueValue="Activo"
            falseValue="Inactivo"
            :class="{
              'p-inputswitch-checked': credenciales.Estado === 'Activo',
            }"
          />
        </div>
      </div>

      <template #footer>
        <div class="flex justify-end gap-2">
          <Button
            label="Cancelar"
            icon="pi pi-times"
            text
            @click="credencialesDialog = false"
            :disabled="loading"
          />
          <Button
            label="Guardar"
            icon="pi pi-check"
            @click="saveCredenciales"
            :loading="loading"
            class="p-button-success"
          />
        </div>
      </template>
    </Dialog>
  </div>
</template>
