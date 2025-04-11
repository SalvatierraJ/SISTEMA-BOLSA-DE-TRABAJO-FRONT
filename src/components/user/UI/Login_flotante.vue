<template>
    <div
      class="flex flex-col items-center gap-y-4 py-6 mx-4 md:mx-32 p-4 md:p-8 shadow-xl rounded-md max-w-sm w-full login border-gray-200 bg-white"
      @click.stop>
      <form @submit.prevent="handleLogin" class="w-full">
        <div class="w-full mb-4">
          <label for="usuario" class="block text-sm font-medium text-gray-700 mb-2">Nombre de usuario</label>
          <input v-model="Usuario" 
                 id="usuario" 
                 name="Usuario" 
                 type="text" 
                 placeholder="Nombre de usuario"
                 class="rounded-md h-10 w-full px-3 py-2 border border-gray-300 focus:outline-none focus:ring-1 focus:ring-blue-500 focus:border-blue-500">
        </div>
  
        <div class="w-full mb-3">
          <label for="password" class="block text-sm font-medium text-gray-700 mb-2">Contraseña</label>
          <input v-model="Clave" 
                 id="password" 
                 name="Clave" 
                 type="password" 
                 placeholder="Contraseña"
                 class="rounded-md h-10 w-full px-3 py-2 border border-gray-300 focus:outline-none focus:ring-1 focus:ring-blue-500 focus:border-blue-500">
        </div>
  
        <button type="button" 
                @click="handleForgotPassword" 
                class="text-sm text-blue-600 hover:underline self-start mb-4">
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
  
        <p v-if="error" class="mt-3 text-red-500 text-sm text-center">{{ error }}</p>
      </form>
    </div>
</template>
  
  <script setup>
  const props = defineProps(
    {isLog: Boolean, buttonLogin: String}
  );
  import { ref } from 'vue';
  import { useAuthStore } from '@/stores/auth';
  const Usuario = ref('');
  const Clave = ref('');
  const error = ref('');
  const router = useRouter();
  const auth = useAuthStore();
  const isLoading = ref(false);
  import { useRouter } from 'vue-router';
  const route = useRouter(); // Importar el enrutador para redirigir después del login
  const emit = defineEmits(['update:isLog', 'update:buttonLogin', 'close']); // Emitir evento para actualizar `isLog`

  
  // Función para manejar el intento de login
  const handleLogin = async () => {
    isLoading.value = true;
    error.value = '';
  
    try {
      await auth.login(Usuario.value, Clave.value);
      Usuario.value = "";
      Clave.value = "";
      if(localStorage.getItem('rol') == "admin") {
        route.push('/admin');
      }
      emit('update:isLog', true);
      emit('update:buttonLogin', "log out");



      // router.push('/dashboard');
    } catch (err) {
      error.value = err;
    } finally {
      isLoading.value = false;
    }
  };
  
  // Función para manejar el olvido de contraseña
  const handleForgotPassword = () => {
    console.log('El usuario olvidó la contraseña.');
    alert('Funcionalidad de recuperar contraseña no implementada aún.');
  };
  </script>
  
  <style scoped></style>