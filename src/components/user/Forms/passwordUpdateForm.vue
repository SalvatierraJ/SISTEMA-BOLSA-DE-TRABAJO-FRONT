<template>
    <form id="passwordUpdateForm" method="POST" class="mx-auto rounded-xl space-y-4 mt-5 ">
        <div class="mx-3">
            <!-- TITULO -->
            <h2 class="text-2xl font-bold text-gray-800 mb-6">Cuenta</h2>
            <!-- Usuario -->
            <div class="pb-5 grid grid-cols-1 md:grid-cols-2 gap-4 ">
                <div class="mb-3 p-1">
                    <label for="usuario" class="label-estilo">Usuario</label>
                    <input type="text" name="usuario" id="usuario" v-model="usuario" placeholder="Usuario"
                        class="input-estilo" />
                </div>
            <!-- Contraseña -->
                <div class="mb-3 p-1">
                    <label for="codigo" class="label-estilo">Contraseña</label>
                    <input type="password" name="codigo" id="codigo" v-model="contrasena" placeholder="Contraseña"
                        class="input-estilo" />
                </div>
            </div>
            <!-- Botón enviar -->
            <div class="pt-4 text-center">
                <button type="submit"
                    class="bg-[#cf152d] hover:bg-[#cf152d] text-white font-semibold py-2 px-4 rounded-lg transition ">
                    Guardar Cambios
                </button>
            </div>
        </div>
    </form>
</template>

<script setup>
import { ref, onMounted } from 'vue'

import { useAuthStore } from '@/stores/auth';

const authUser = useAuthStore()
const usuario = ref('') 
const contrasena = ref('') 

onMounted(async () => {
    const response = await authUser.fetchUser();
    const user = response
    console.log('Datos del usuario:', user)
    usuario.value = user.Usuario || '';
  
})
</script>

<style scoped>
.input-estilo {
  width: 100%;
  border: 1px solid #d1d5db; 
  border-radius: 0.5rem; 
  padding: 0.5rem 1rem; 
  outline: none;
  transition: box-shadow 0.2s ease-in-out;
}

.input-estilo:focus {
  box-shadow: 0 0 0 2px #60a5fa; 
}

.label-estilo {
  display: block;                 
  font-size: 0.875rem;            
  font-weight: 500;               
  color: #374151;                 
  margin-bottom: 0.5rem;         
}
</style>