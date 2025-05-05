<template>
    <form @submit.prevent="guardarPerfil" class="mx-auto rounded-xl space-y-4 mt-5">
      <div class="mx-3">
        <h2 class="text-2xl font-bold text-gray-800 mb-6">Información Personal</h2>
  
        <section class="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div class="p-1 md:mb-3">
            <label for="nombre" class="label-estilo">Nombre</label>
            <input type="text" id="nombre" v-model="perfil.nombre" class="input-estilo" />
          </div>
  
          <div class="p-1 md:mb-3">
            <label for="apellidos" class="label-estilo">Apellidos</label>
            <input type="text" id="apellidos" v-model="perfil.apellidos" class="input-estilo" />
          </div>
        </section>
  
        <section class="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div class="mb-3 p-1">
            <label for="carrera" class="label-estilo">Carrera</label>
            <input type="text" id="carrera" v-model="perfil.carrera" class="input-estilo" />
          </div>
  
          <div class="mb-3 p-1">
            <label for="telefono" class="label-estilo">Teléfono</label>
            <input type="text" id="telefono" v-model="perfil.telefono" class="input-estilo" />
          </div>
  
          <div class="mb-3 p-1">
            <label for="correo" class="label-estilo">Correo electrónico</label>
            <input type="email" id="correo" v-model="perfil.correo" class="input-estilo" />
          </div>
  
          <div class="mb-3 p-1">
            <label for="ci" class="label-estilo">CI</label>
            <input type="text" id="ci" v-model="perfil.ci" class="input-estilo" />
          </div>
  
          <div class="mb-3 p-1">
            <label for="genero" class="label-estilo">Género</label>
            <select id="genero" v-model="perfil.genero" class="input-estilo">
              <option value="">Selecciona una opción</option>
              <option value="Masculino">Masculino</option>
              <option value="Femenino">Femenino</option>
            </select>
          </div>
        </section>
  
        <div class="pt-4 text-center">
          <button type="submit" class="bg-[#cf152d] hover:bg-[#cf152d] text-white font-semibold py-2 px-4 rounded-lg transition">
            Guardar Cambios
          </button>
        </div>
      </div>
    </form>
  </template>
  
  <script setup>
  import { ref, onMounted } from 'vue'
  import axios from 'axios'
  
  const perfil = ref({
    nombre: '',
    apellidos: '',
    carrera: '',
    telefono: '',
    correo: '',
    ci: '',
    genero: ''
  })
  
  onMounted(async () => {
    try {
      const token = localStorage.getItem('token')
      if (!token) throw new Error('No se ha encontrado el token')
  
      const response = await axios.get('http://127.0.0.1:8000/api/user', {
        headers: {
          Authorization: `Bearer ${token}`
        }
      })
  
      const user = response.data.user
      console.log('Respuesta del backend:', user)
  
      // Acceder a la primera persona del arreglo "personas"
      const persona = user.personas?.[0]
  
      perfil.value = {
        nombre: persona?.Nombre || '',
        apellidos: persona?.Apellido1 || '',
        carrera: '', // Llenar si la carrera está en otra tabla
        telefono: '', // Llenar si luego haces load('telefonos')
        correo: persona?.Correo || '',
        ci: persona?.CI || '',
        genero: persona?.Genero === true ? 'Masculino' : 'Femenino'
      }
  
    } catch (error) {
      console.error('Error al cargar perfil:', error)
      alert('No se pudieron cargar los datos')
    }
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
  