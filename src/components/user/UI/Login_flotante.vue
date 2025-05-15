<template>
  <div
    class="flex flex-col items-center gap-y-4 py-6 mx-4 md:mx-32 p-4 md:p-8 shadow-xl rounded-md max-w-sm w-full login border-gray-200 bg-white"
    @click.stop>
    <form @submit.prevent="handleLogin" class="w-full">
      <div class="w-full mb-4">
        <label for="usuario" class="block text-sm font-medium text-gray-700 mb-2">Nombre de usuario</label>
        <input v-model="Usuario" id="usuario" name="Usuario" type="text" placeholder="Nombre de usuario"
          class="rounded-md h-10 w-full px-3 py-2 border border-gray-300 focus:outline-none focus:ring-1 focus:ring-blue-500 focus:border-blue-500">
      </div>

      <div class="w-full mb-3">
        <label for="password" class="block text-sm font-medium text-gray-700 mb-2">Contraseña</label>
        <input v-model="Clave" id="password" name="Clave" type="password" placeholder="Contraseña"
          class="rounded-md h-10 w-full px-3 py-2 border border-gray-300 focus:outline-none focus:ring-1 focus:ring-blue-500 focus:border-blue-500">
      </div>

      <button type="button" @click="handleForgotPassword" class="text-sm text-blue-600 hover:underline self-start mb-4">
        ¿Olvidó su contraseña?
      </button>

      <button type="submit"
        class="w-full text-white h-12 md:h-10 bg-red-500 hover:bg-red-600 rounded-md font-semibold transition duration-150 ease-in-out flex items-center justify-center text-base md:text-sm"
        :disabled="isLoading">
        <template v-if="isLoading">
          <svg class="animate-spin h-5 w-5 mr-2 text-white" xmlns="http://www.w3.org/2000/svg" fill="none"
            viewBox="0 0 24 24">
            <circle class="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" stroke-width="4"></circle>
            <path class="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v8H4z"></path>
          </svg>
          Cargando...
        </template>
        <template v-else>
          Acceder
        </template>
      </button>

      <div class="mt-4 flex justify-center gap-4">
        <!-- Botón solo icono Google -->
        <button type="button" @click="loginWithGoogle"
          class="bg-white text-red-600 border border-black rounded-full p-3 hover:bg-gray-100 transition"
          :disabled="isLoading" aria-label="Login con Google">
          <i class="pi pi-google text-xl"></i>
        </button>

        <!-- Botón solo icono Microsoft -->
        <button type="button" @click="loginWithMicrosoft"
          class="bg-black text-white border border-white rounded-full p-3 hover:bg-gray-800 transition"
          :disabled="isLoading" aria-label="Login con Microsoft">
          <i class="pi pi-microsoft text-xl"></i>
        </button>
      </div>



      <p v-if="error" class="mt-3 text-red-500 text-sm text-center">{{ error }}</p>
    </form>
  </div>
</template>

<script setup>
const props = defineProps(
  { isLog: Boolean, buttonLogin: String }
);
import { useToast } from 'primevue/usetoast';

import { onMounted, ref, watch } from 'vue';
import { useAuthStore } from '@/stores/auth';
const Usuario = ref('');
const Clave = ref('');
const error = ref('');
const router = useRouter();
const auth = useAuthStore();
const isLoading = ref(false);
import { useRouter } from 'vue-router';
import { useAuth0 } from '@auth0/auth0-vue';
const route = useRouter();
const emit = defineEmits(['update:isLog', 'update:buttonLogin', 'close']);
const toast = useToast();
const { isAuthenticated, isLoading: auth0Loading, getAccessTokenSilently, loginWithRedirect } = useAuth0();



const handleLogin = async () => {
  isLoading.value = true;
  error.value = '';

  try {
    const userData = await auth.login(Usuario.value, Clave.value);
    Usuario.value = '';
    Clave.value = '';

    emit('update:isLog', true);
    emit('update:buttonLogin', 'Log out');
    emit('close');

  } catch (err) {
    error.value = 'Usuario o contraseña incorrectos';
    console.error('Login error:', err);
  } finally {
    isLoading.value = false;

  }
};
const loginWithGoogle = () => {
  loginWithRedirect({
    connection: 'google-oauth2',
    authorizationParams: {
      prompt: 'login'
    }
  });
};

const loginWithMicrosoft = () => {
  loginWithRedirect({
    connection: 'windowslive',
    authorizationParams: {
      prompt: 'login'
    }
  });
};

watch(
  () => auth0Loading.value,
  async (loading) => {
    if (!loading && isAuthenticated.value && !auth.token) {
      try {
        const auth0Token = await getAccessTokenSilently();
        await auth.loginToBackend(auth0Token);
        emit('update:isLog', true);
        emit('update:buttonLogin', 'Log out');
        emit('close');
      } catch (err) {
        console.error('Error al procesar login con Google:', err);
        const msg = err?.response?.data?.error || 'No se pudo iniciar sesión';
        toast.add({
          severity: 'error',
          summary: 'Inicio de sesión fallido',
          detail: msg,
          life: 5000
        });

        error.value = msg;
      }
    }
  }
);
// Función para manejar el olvido de contraseña
const handleForgotPassword = () => {
  console.log('El usuario olvidó la contraseña.');
  alert('Funcionalidad de recuperar contraseña no implementada aún.');
};
</script>

<style scoped></style>
