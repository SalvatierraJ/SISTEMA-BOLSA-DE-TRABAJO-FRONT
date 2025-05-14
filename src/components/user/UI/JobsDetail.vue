<template>
  <div v-if="job">
    <!-- Hero Section -->
    <HeroSection :title="job.Title" :description="job.Subtitle" bannerType="custom" :bannerImage="job.Image"
      variant="normal" customClass="mb-8" />

    <div class="m-1">
      <section class="container mx-auto px-6 py-12 grid grid-cols-1 md:grid-cols-3 gap-8">
        <!-- Contenido Principal -->
        <div class="md:col-span-2 bg-white p-6 rounded-lg shadow-lg">
          <h3 class="text-2xl font-bold text-gray-800">
            <i class="pi pi-briefcase" style="font-size: 1.5rem; color: #cf152d;"></i> Objetivo del Cargo
          </h3>
          <p class="text-gray-600 mt-2">{{ job.Description }}</p>

          <h3 class="text-2xl font-bold text-gray-800 mt-6"><i class="pi pi-bullseye"
              style="font-size: 1.5rem; color: #cf152d;"></i> Requisitos</h3>
          <ul class="list-disc pl-6 text-gray-600">
            <li v-for="(item, index) in job.requisitos" :key="index">
              {{ item }}
            </li>
          </ul>

          <h3 class="text-2xl font-bold text-gray-800 mt-6">
            <i class="pi pi-bullseye" style="font-size: 1.5rem; color: #cf152d;"></i> Competencias Clave
          </h3>
          <ul class="list-disc pl-6 text-gray-600">
            <li v-for="(item, index) in job.competencias" :key="index">
              {{ item }}
            </li>
          </ul>
          <div class="mt-6 flex justify-center w-1/2 mx-auto">
            <Button v-if="!postulado" label="Postularme" icon="pi pi-file" severity="danger"
              @click="mostrarDialogo = true" class="w-full bg-red-600 hover:bg-red-700" />
            <Button v-else label="Postulado" icon="pi pi-check" severity="success" class="w-full" disabled />
          </div>
        </div>

        <!-- Sidebar -->
        <aside class="bg-white p-6 rounded-lg shadow-lg">
          <h3 class="text-xl font-bold text-gray-800">
            Detalles del Trabajo
          </h3>
          <ul class="mt-4 space-y-2 text-gray-600">
            <li><strong><i class="pi pi-calendar-minus" style="font-size: 1rem; color: #cf152d;"></i> Fecha de
                publicación:</strong> {{ job.Date }}</li>
            <li><strong><i class="pi pi-calendar-minus" style="font-size: 1rem; color: #cf152d;"></i> Fecha de
                caducidad:</strong> {{ job.EndDate }}</li>
            <li><strong><i class="pi pi-map-marker" style="font-size: 1rem; color: #cf152d;"></i> Ubicación:</strong> {{
              job.Location }}</li>
            <li><strong><i class="pi pi-briefcase" style="font-size: 1rem; color: #cf152d;"></i> Tipo:</strong> {{
              job.Tipo }}</li>
            <li><strong><i class="pi pi-building" style="font-size: 1rem; color: #cf152d;"></i> Empresa:</strong> {{
              job.Company }}</li>
          </ul>

          <h3 class="text-xl font-bold text-gray-800 mt-6">Contacto</h3>
          <ul class="mt-4 space-y-2 text-gray-600">
            <li><i class="pi pi-phone" style="font-size: 1rem; color: #cf152d;"></i> <strong>Teléfono:</strong> {{
              job.Telefono }}</li>
            <li>
              <i class="pi pi-envelope" style="font-size: 1rem; color: #cf152d;"></i> <strong>Correo:</strong>
              <a :href="'mailto:' + job.Correo" class="text-blue-500 underline">{{ job.Correo }}</a>
            </li>
          </ul>

          <h3 class="text-xl font-bold text-gray-800 mt-6">
            <i class="pi pi-globe" style="font-size: 1rem; color: #cf152d;"></i> Redes Sociales
          </h3>
          <a :href="job.RedSocial" target="_blank" class="text-blue-500 hover:underline">
            {{ job.RedSocial }}
          </a>
        </aside>
      </section>
    </div>
  </div>

  <div v-else class="text-center text-gray-500 text-lg mt-12">
    Cargando detalles del trabajo...
  </div>

  <!-- Diálogo de Postulación -->
  <Dialog v-model:visible="mostrarDialogo" modal header="Selecciona tu CV" :style="{ width: '800px' }">
    <div class="space-y-4">
      <!-- SUBIR PDF -->
      <div>
        <label class="block mb-2 font-semibold text-gray-700">Subir nuevo CV (PDF)</label>
        <div v-if="cvsGuardados && cvsGuardados.length != 3">
          <input type="file" accept="application/pdf" @change="handleFileUpload"
            class="w-full p-2 border rounded shadow-sm file:bg-red-600 file:text-white file:border-none file:px-4 file:py-2" />
        </div>

        <!-- PREVISUALIZACIÓN PDF -->
        <div v-if="cvSeleccionado && cvSeleccionado.type === 'application/pdf'" class="mt-4">
          <div class="flex justify-between items-center mb-2">
            <p class="text-sm font-medium text-gray-700">Archivo seleccionado:</p>
            <Button icon="pi pi-eye" text severity="danger" @click="previewCV" label="Vista previa" class="text-red-600 hover:text-red-700" />
          </div>
          <p class="text-sm text-gray-600 truncate">{{ cvSeleccionado.name }}</p>
        </div>
      </div>

      <!-- CV GUARDADOS -->
      <div>
        <label class="block mb-2 font-semibold text-gray-700">O seleccionar uno guardado</label>
        <div v-if="cvsGuardados && cvsGuardados.length > 0">
          <div v-for="cv in cvsGuardados" :key="cv.Id_Multimedia"
            class="flex items-center justify-between gap-2 p-2 hover:bg-gray-50 rounded">
            <div class="flex items-center gap-2">
              <Checkbox :binary="true" :modelValue="cvSeleccionado?.Id_Multimedia === cv.Id_Multimedia"
                @change="() => seleccionarCVGuardado(cv)" />
              <span class="text-gray-800">{{ cv.Titulo }}</span>
            </div>
            <div class="flex gap-2">
              <Button icon="pi pi-trash" text severity="danger" @click="confirmarEliminacion(cv.Id_Multimedia)" label="Eliminar" class="text-red-600 hover:text-red-700" />
              <Button icon="pi pi-eye" text severity="danger" @click="previewCVGuardado(cv.Nombre)" label="Vista previa" class="text-red-600 hover:text-red-700" />
            </div>
          </div>
        </div>

        <!-- Opcional: mensaje si no hay CVs -->
        <div v-else class="text-gray-500 italic">No tienes currículums guardados.</div>

      </div>
    </div>

    <template #footer>
      <Button label="Cancelar" icon="pi pi-times" text severity="danger" @click="mostrarDialogo = false" class="text-red-600 hover:text-red-700" />
      <Button label="Enviar Postulación" icon="pi pi-check" severity="danger" class="bg-red-600 hover:bg-red-700 border-none"
        @click="enviarPostulacion(job.id_trabajo)" :loading="loading" />
    </template>
  </Dialog>

  <Dialog v-model:visible="mostrarPreview" modal header="Vista Previa del CV"
  :style="{ width: '90vw', height: '90vh' }" contentStyle="height: calc(100% - 4rem); padding: 0;">
  <template #default>
    <div class="h-full w-full">
      <iframe v-if="previewUrl" :src="previewUrl" class="w-full h-full border-0" />
    </div>
  </template>
</Dialog>

<!-- Diálogo de Confirmación de Eliminación -->
<Dialog
  v-model:visible="mostrarConfirmacionEliminacion"
  modal
  header="¿Eliminar Currículum?"
  :style="{ width: '500px' }"
  :pt="{
    header: { class: 'bg-red-600 text-white text-lg font-semibold' },
    content: { class: 'bg-white' },
    footer: { class: 'bg-gray-50' }
  }"
>
  <div class="p-4 text-gray-700 space-y-3">
    <p>
      Estás a punto de eliminar este currículum de forma permanente. Esta acción
      <span class="font-semibold text-red-600">no se puede deshacer</span>.
    </p>
    <p>
      <span class="font-semibold">Importante:</span> Si ya postulaste a alguna oferta laboral activa con este CV,
      <span class="text-red-600 font-semibold">la empresa ya no podrá visualizarlo</span>.
    </p>
    <p>¿Deseas continuar con la eliminación?</p>
  </div>

  <template #footer>
    <div class="flex justify-end gap-2 px-4 pb-4">
      <Button
        label="Cancelar"
        icon="pi pi-times"
        text
        severity="danger"
        @click="mostrarConfirmacionEliminacion = false"
        class="text-red-600 hover:text-red-700"
      />
      <Button
        label="Eliminar"
        icon="pi pi-trash"
        severity="danger"
        class="bg-red-600 hover:bg-red-700 border-none text-white"
        @click="confirmarEliminarCV" :loading="loading"
      />
    </div>
  </template>
</Dialog>


</template>

<script>
import HeroSection from "@/components/user/UI/HeroSection.vue";
import useJobStore from "@/stores/jobsStore";
import Dialog from 'primevue/dialog';
import Checkbox from 'primevue/checkbox';
import Button from 'primevue/button';
import { ref, onMounted } from 'vue';
import { useToast } from 'primevue/usetoast';
import { usePostulacionesStore } from '@/stores/postulacionesStore';
import { useRoute } from 'vue-router';

export default {
  name: "JobsDetail",
  components: {
    HeroSection,
    Dialog,
    Button,
    Checkbox
  },
  data() {
    return {
      job: null,
    };
  },
  setup() {
    const mostrarDialogo = ref(false);
    const mostrarPreview = ref(false);
    const mostrarConfirmacionEliminacion = ref(false);
    const cvAEliminar = ref(null);
    const postulado = ref(false);
    const cvSeleccionado = ref(null);
    const cvsGuardados = ref([]);
    const previewUrl = ref(null);
    const loading = ref(false);
    const toast = useToast();
    const postulaciones = ref([]);
    const postulacionesStore = usePostulacionesStore();
    const route = useRoute();

    const handleFileUpload = (event) => {
      const file = event.target.files[0];
      if (file && file.type === "application/pdf") {
        cvSeleccionado.value = file;
      } else {
        toast.add({
          severity: 'warn',
          summary: 'Formato no válido',
          detail: 'Solo se permiten archivos PDF',
          life: 3000
        });
      }
    };

    const previewCV = () => {
      if (cvSeleccionado.value) {
        previewUrl.value = URL.createObjectURL(cvSeleccionado.value);
        mostrarPreview.value = true;
      }
    };

    const previewCVGuardado = (cv) => {
      try {
        previewUrl.value = cv; // ← usa directamente la URL del CV
        mostrarPreview.value = true;
      } catch (error) {
        toast.add({
          severity: 'error',
          summary: 'Error',
          detail: 'No se pudo cargar la vista previa del CV',
          life: 3000
        });
      }
    };

    const enviarPostulacion = async (id_trabajo) => {
      if (!cvSeleccionado.value) {
        toast.add({
          severity: 'warn',
          summary: 'Advertencia',
          detail: 'Debes seleccionar o subir un CV',
          life: 3000
        });
        return;
      }

      loading.value = true;
      try {
        const formData = new FormData();
        formData.append('id_trabajo', id_trabajo);
        // Si es un archivo nuevo (File object)
        if (cvSeleccionado.value instanceof File) {
          formData.append('cv', cvSeleccionado.value);
        }
        // Si es un CV guardado (objeto con Id_Multimedia)
        else if (cvSeleccionado.value.Id_Multimedia) {
          formData.append('cvGuardado', cvSeleccionado.value.Id_Multimedia);
        }

        await postulacionesStore.postular(formData);
        mostrarDialogo.value = false;
        postulado.value = true;

        toast.add({
          severity: 'success',
          summary: 'Postulación enviada',
          detail: 'Tu CV ha sido enviado exitosamente',
          life: 3000
        });
      } catch (error) {
        console.error('Error al enviar postulación:', error);
        toast.add({
          severity: 'error',
          summary: 'Error',
          detail: 'No se pudo enviar la postulación',
          life: 3000
        });
      } finally {
        loading.value = false;
      }
    };

    const seleccionarCVGuardado = (cv) => {
      cvSeleccionado.value = cv;
    };
    const verificarSiYaPostulo = (idTrabajo) => {
      const yaPostulado = postulaciones.value.some(
        (postulacion) => postulacion.Id_Trabajo === idTrabajo
      );

      postulado.value = yaPostulado;
    };
    const confirmarEliminacion = (id) => {
      cvAEliminar.value = id;
      mostrarConfirmacionEliminacion.value = true;
    };

    const confirmarEliminarCV = async () => {
      loading.value = true;
      if (cvAEliminar.value) {
        console.log(cvAEliminar.value);
        await postulacionesStore.eliminarCurriculum(cvAEliminar.value);
        await postulacionesStore.getCurriculum();
        mostrarConfirmacionEliminacion.value = false;
        cvAEliminar.value = null;
        loading.value = false;
        toast.add({
          severity: 'success',
          summary: 'CV Eliminado',
          detail: 'El CV ha sido eliminado exitosamente',
          life: 3000
        });
      }
    };

    onMounted(async () => {
      await postulacionesStore.getCurriculum();
      cvsGuardados.value = postulacionesStore.curriculum;
      await postulacionesStore.obtenerPostulaciones();
      postulaciones.value = postulacionesStore.postulaciones;
      verificarSiYaPostulo(parseInt(route.params.id));
    });

    return {
      mostrarDialogo,
      mostrarPreview,
      mostrarConfirmacionEliminacion,
      postulado,
      cvSeleccionado,
      cvsGuardados,
      previewUrl,
      loading,
      confirmarEliminacion,
      confirmarEliminarCV,
      enviarPostulacion,
      handleFileUpload,
      previewCV,
      previewCVGuardado,
      seleccionarCVGuardado,
    };
  },
  async mounted() {
    const id = parseInt(this.$route.params.id);

    const jobStore = useJobStore();
    const job = await jobStore.getJobById(id);
    if (!job) {
      console.warn("No se encontró el trabajo con ese ID");
      return;
    }
    try {
      const procesarCampo = (campo) => {
        if (!campo) return [];

        try {
          let parsed = JSON.parse(campo);

          if (typeof parsed === "string") {
            parsed = parsed.replace(/^\\"|\\\"$/g, "");
            return parsed.split(",").map((item) => item.trim());
          }
          if (Array.isArray(parsed)) {
            return parsed;
          }
          return [parsed];
        } catch (e) {
          if (typeof campo === "string") {
            return campo.split(",").map((item) => item.trim());
          }
          return [campo];
        }
      };

      this.job = {
        id_trabajo: job.Id_Trabajo,
        Title: job.Titulo,
        Subtitle: job.Duracion || "Duración no especificada",
        Description: job.Descripcion || "Sin descripción",
        requisitos: procesarCampo(job.Requisitos),
        competencias: procesarCampo(job.Competencia),
        Date: new Date(job.Fecha_Inicio).toLocaleDateString(),
        EndDate: new Date(job.Fecha_Fin).toLocaleDateString(),
        Location: job.Ubicacion || "No especificada",
        Tipo: job.Modalidad || "N/A",
        Company: job.empresa?.Nombre || "Empresa no registrada",
        Telefono: job.empresa?.Id_Telefono || "No Disponible",
        Correo: job.empresa?.Correo || "No disponible",
        RedSocial: job.empresa?.Direccion_Web || "#",
        Image: job.multimedia?.[0]?.Nombre || "/default.jpg",
      };
    } catch (err) {
      console.error("Error procesando los datos del trabajo:", err);
    }
  }
};
</script>

<style scoped>
.p-dialog {
  max-height: 90vh;
}
</style>
