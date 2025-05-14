<script setup>
import { ref, onMounted, watch } from 'vue';
import { useToast } from 'primevue/usetoast';
import { useTestimonioStore } from '@/stores/testimoniosStore.js';
import { useAuthStore } from '@/stores/auth';

const showDialog = ref(false);
const submitted = ref(false);
const loading = ref(false);
const toast = useToast();
const testimoniosStore = useTestimonioStore();
const authStore = useAuthStore();

const testimonio = ref({
  titulo: '',
  comentario: ''
});


watch(
  () => authStore.user,
  (nuevoUsuario) => {
    if (!nuevoUsuario) return;

    const fechaRegistro = new Date(nuevoUsuario.created_at);
    const hoy = new Date();
    const diasTranscurridos = (hoy - fechaRegistro) / (1000 * 60 * 60 * 24);
    const testimonios = nuevoUsuario.testimonios || [];

    if (diasTranscurridos >= 7 && testimonios.length < 1) {
      showDialog.value = true;
    }
  },
  { immediate: true }
);

onMounted(async () => {
  await authStore.fetchUser();
});

async function enviarTestimonio() {
  submitted.value = true;

  if (!testimonio.value.titulo.trim() || !testimonio.value.comentario.trim()) {
    return;
  }

  loading.value = true;

  try {
    await testimoniosStore.analisarTestimonio({
      Titulo: testimonio.value.titulo,
      Comentario: testimonio.value.comentario
    });

    await testimoniosStore.createTestimonios({
      Titulo: testimonio.value.titulo,
      Comentario: testimonio.value.comentario
    });

    toast.add({
      severity: 'success',
      summary: 'Enviado',
      detail: '¡Gracias por compartir tu experiencia!',
      life: 3000
    });

    showDialog.value = false;
    submitted.value = false;
    testimonio.value = { titulo: '', comentario: '' };
  } catch (error) {
    let mensaje = 'No se pudo enviar el testimonio.';

    if (error?.response?.data?.error ) {
     
      mensaje = error.response.data.error;
    } else if (typeof error === 'string') {
      mensaje = error;
    } else if (error?.message) {
      mensaje = error.message;
    }
    toast.add({
      severity: 'error',
      summary: 'Comentario rechazado',
      detail: mensaje,
      life: 5000
    });
  } finally {
    loading.value = false;
  }
}
</script>



<template>
  <Dialog v-model:visible="showDialog" modal :closable="false" :style="{ width: '500px' }" class="popup-dialog">
    <template #header>
      <div class="header-box">
        <h2 class="text-white text-lg font-bold">¡Queremos conocer tu experiencia!</h2>
      </div>
    </template>

    <div class="dialog-body">
      <div class="mb-4">
        <label class="text-red-700 font-medium block mb-1">Título del Testimonio</label>
        <InputText v-model="testimonio.titulo" class="w-full custom-input"
          :class="{ 'p-invalid': submitted && !testimonio.titulo }" placeholder="Ej. Gran oportunidad" />
        <small v-if="submitted && !testimonio.titulo" class="text-red-300">Campo requerido</small>
      </div>

      <div class="mb-4">
        <label class="text-red-700 font-medium block mb-1">Comentario</label>
        <Textarea v-model="testimonio.comentario" class="w-full custom-textarea" autoResize rows="5"
          :class="{ 'p-invalid': submitted && !testimonio.comentario }"
          placeholder="Comparte tu experiencia en la plataforma..." />
        <small v-if="submitted && !testimonio.comentario" class="text-red-300">Campo requerido</small>
      </div>
    </div>

    <template #footer>
      <div class="footer-actions">
        <Button label="Cancelar" icon="pi pi-times" class="cancel-btn" @click="showDialog = false" />
        <Button label="Enviar" icon="pi pi-check" class="submit-btn" @click="enviarTestimonio" />
      </div>
    </template>
  </Dialog>
  <Toast />

</template>

<style scoped>
.popup-dialog {
  background-color: #ffffff;
  border-radius: 1rem;
  padding: 0;
  color: rgb(240, 240, 240);
}

.header-box {
  background-color: #c40000;
  padding: 1rem 1.5rem;
  border-top-left-radius: 1rem;
  border-top-right-radius: 1rem;
  box-shadow: 0 4px 10px rgba(0, 0, 0, 0.3);
}

.dialog-body {
  padding: 1.5rem;
  background-color: #fff5f5;
}

.footer-actions {
  display: flex;
  justify-content: flex-end;
  border-bottom-left-radius: 1rem;
  border-bottom-right-radius: 1rem;
}

.cancel-btn {
  background-color: transparent;
  color: rgb(116, 4, 4);
  border: 1px solid #c40000;
  margin-right: 0.5rem;
}

.cancel-btn:hover {
  background-color: #c40000;
  color: white;
}

.cancel-btn:active {
  background-color: #c40000;
  color: white;
}

.submit-btn {
  background-color: #c40000;
  border: none;
  color: white;
}

.custom-input,
.custom-textarea {
  background-color: white;
  color: #000;
  border-radius: 0.5rem;
  padding: 0.75rem;
}
</style>
