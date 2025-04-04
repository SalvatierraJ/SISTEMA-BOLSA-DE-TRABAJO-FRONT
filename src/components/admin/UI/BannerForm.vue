<template>
  <div class="p-4">
    <h1 class="text-2xl font-bold mb-4">Gestionar Banners</h1>

    <button @click="openModal" class="bg-blue-500 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded mb-4">
      Nuevo Banner
    </button>

    <div v-if="showModal" class="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
      <div class="bg-white p-6 rounded-lg shadow-lg w-full max-w-2xl">
        <button @click="closeModal" class="absolute top-3 right-4 text-gray-500 hover:text-gray-700 text-2xl">&times;</button>
        <h2 class="text-xl font-semibold mb-4">{{ isEditing ? 'Editar Banner' : 'Nuevo Banner' }}</h2>

        <form @submit.prevent="saveBanner" class="space-y-4">
          <div>
            <label for="image_url" class="block text-sm font-medium text-gray-700">URL de la Imagen:</label>
            <input v-model="currentBanner.image_url" type="url" id="image_url" name="image_url" required
              class="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500 sm:text-sm">
              <div v-if="currentBanner.image_url" class="mt-2">
                <p class="text-sm text-gray-500">Previsualización:</p>
                <img :src="currentBanner.image_url" :alt="`Preview of ${currentBanner.image_url}`" class="max-w-full h-auto max-h-64 object-contain border rounded">
              </div>
          </div>

          <div>
            <label for="link_url" class="block text-sm font-medium text-gray-700">URL de Destino (opcional):</label>
            <input v-model="currentBanner.link_url" type="url" id="link_url" name="link_url"
              class="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500 sm:text-sm">
          </div>

            <div>
             <label class="block text-sm font-medium text-gray-700">Aplicar a:</label>
            <div class="mt-2 space-y-2">

                <div>
                    <input type="checkbox" id="all" v-model="currentBanner.applyTo.all" class="form-checkbox h-4 w-4 text-blue-600">
                    <label for="all" class="ml-2 text-sm text-gray-700">Todos los usuarios</label>
                </div>

                <div>
                   <input type="checkbox" id="faculty" v-model="showFaculty"  class="form-checkbox h-4 w-4 text-blue-600">
                    <label for="faculty" class="ml-2 text-sm text-gray-700">Por Facultad</label>
                    <select v-if="showFaculty" v-model="currentBanner.applyTo.faculty"  class="ml-4 mt-1 block w-1/2 px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500 sm:text-sm">
                        <option value="" disabled>Seleccione una facultad</option>
                        <option v-for="faculty in faculties" :key="faculty" :value="faculty">{{ faculty }}</option>
                    </select>
                </div>

                <div>
                    <input type="checkbox" id="career" v-model="showCareer" class="form-checkbox h-4 w-4 text-blue-600">
                    <label for="career" class="ml-2 text-sm text-gray-700">Por Carrera</label>
                     <select v-if="showCareer" v-model="currentBanner.applyTo.career" class="ml-4 mt-1 block w-1/2 px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500 sm:text-sm">
                        <option value="" disabled>Seleccione una carrera</option>
                        <option v-for="career in careers" :key="career" :value="career">{{ career }}</option>
                     </select>
                </div>
            </div>
          </div>

          <div class="flex justify-end">
            <button type="button" @click="closeModal"
              class="mr-2 bg-gray-500 hover:bg-gray-700 text-white font-bold py-2 px-4 rounded focus:outline-none focus:shadow-outline">
              Cancelar
            </button>
            <button type="submit"
              class="bg-blue-500 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded focus:outline-none focus:shadow-outline">
              Guardar
            </button>
          </div>
        </form>
      </div>
    </div>

    <div class="overflow-x-auto">
      <table class="min-w-full divide-y divide-gray-200">
        <thead class="bg-gray-50">
          <tr>
            <th scope="col" class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Imagen</th>
            <th scope="col" class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">URL de Destino</th>
            <th scope="col" class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Aplicar a</th>
            <th scope="col" class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Acciones</th>
          </tr>
        </thead>
        <tbody class="bg-white divide-y divide-gray-200">
          <tr v-for="(banner, index) in banners" :key="index">
            <td class="px-6 py-4 whitespace-nowrap">
                <img :src="banner.image_url" alt="Banner Preview" class="h-12 w-12 object-cover">
            </td>
            <td class="px-6 py-4 whitespace-nowrap">{{ banner.link_url || 'N/A' }}</td>
            <td class="px-6 py-4 whitespace-nowrap">
              <span v-if="banner.applyTo.all">Todos</span>
              <span v-else-if="banner.applyTo.faculty">Facultad: {{ banner.applyTo.faculty }}</span>
              <span v-else-if="banner.applyTo.career">Carrera: {{ banner.applyTo.career }}</span>
              <span v-else>Personalizado</span>
            </td>
            <td class="px-6 py-4 whitespace-nowrap space-x-2">
                <button @click="editBanner(index)" class="text-indigo-600 hover:text-indigo-900">
                    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor" class="w-6 h-6">
                        <path stroke-linecap="round" stroke-linejoin="round" d="m16.862 4.487 1.687-1.688a1.875 1.875 0 1 1 2.652 2.652L6.832 19.82a4.5 4.5 0 0 1-1.897 1.13l-2.685.8.8-2.685a4.5 4.5 0 0 1 1.13-1.897L16.863 4.486Zm0 0L19.5 7.125" />
                    </svg>
                </button>
                <button @click="deleteBanner(index)" class="text-red-600 hover:text-red-900">
                    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor" class="w-6 h-6">
                        <path stroke-linecap="round" stroke-linejoin="round" d="m20.25 7.5-.625 10.632a2.25 2.25 0 0 1-2.247 2.118H6.622a2.25 2.25 0 0 1-2.247-2.118L3.75 7.5m8.25 3v6.75m0 0-3-3m3 3 3-3M3.375 7.5h17.25c.621 0 1.125-.504 1.125-1.125v-1.5c0-.621-.504-1.125-1.125-1.125H3.375c-.621 0-1.125.504-1.125 1.125v1.5c0 .621.504 1.125 1.125 1.125Z" />
                    </svg>
                </button>
            </td>
          </tr>
        </tbody>
      </table>
    </div>
  </div>
</template>

<script setup>
import { ref, reactive, watch } from 'vue';

const showModal = ref(false);
const isEditing = ref(false);
const currentBanner = reactive({
  image_url: '',
  link_url: '',
   applyTo: {
    all: false,
    faculty: '',
    career: '',
  },
});

const showFaculty = ref(false);
const showCareer = ref(false);

// Lista de banners (simulada, reemplaza con datos de tu backend)
const banners = reactive([
  {
    image_url: 'https://via.placeholder.com/150',
    link_url: 'https://example.com',
    applyTo: { all: true, faculty: '', career: '' },
  },
    {
    image_url: 'https://via.placeholder.com/200',
    link_url: 'https://google.com',
    applyTo: { all: false, faculty: 'Ingeniería', career: '' },
  },
]);

// Opciones para las facultades y carreras (simuladas, reemplaza con tus datos reales)
const faculties = ['Ingeniería', 'Ciencias Sociales', 'Salud'];
const careers = ['Sistemas', 'Derecho', 'Medicina', 'Psicología'];


const openModal = () => {
  // Resetear el formulario y el estado de edición al abrir el modal
  currentBanner.image_url = '';
  currentBanner.link_url = '';
    currentBanner.applyTo = { all: false, faculty: '', career: '' };
    showFaculty.value = false;
    showCareer.value = false;
  isEditing.value = false;
  showModal.value = true;
};

const closeModal = () => {
  showModal.value = false;
};

const saveBanner = () => {
     // Validacion basica
    if (!currentBanner.image_url) {
        alert('Por favor, ingrese la URL de la imagen.');
        return;
    }
    if (!currentBanner.applyTo.all && !currentBanner.applyTo.faculty && !currentBanner.applyTo.career) {
        alert("Debe seleccionar al menos una opción de 'Aplicar a'")
        return;
    }
    if(currentBanner.applyTo.faculty && !faculties.includes(currentBanner.applyTo.faculty)){
        alert('Seleccione una facultad válida');
        return;
    }

    if(currentBanner.applyTo.career && !careers.includes(currentBanner.applyTo.career)){
        alert('Seleccione una carrera válida');
        return;
    }
  if (isEditing.value) {
    // Lógica para actualizar el banner existente (ya implementada)
  } else {
    // Lógica para agregar un nuevo banner
    banners.push({ ...currentBanner }); // Clonamos el objeto para evitar mutaciones directas
  }
  closeModal();
};



const editBanner = (index) => {
  // Copiar los datos del banner seleccionado al formulario
    Object.assign(currentBanner, banners[index]); //  Copia los valores.
    showFaculty.value = !!currentBanner.applyTo.faculty; //Usa !! para convertir strings a boolean
    showCareer.value = !!currentBanner.applyTo.career;
    isEditing.value = true;
    showModal.value = true;
      banners.splice(index, 1);

};

const deleteBanner = (index) => {
  if (confirm('¿Estás seguro de que quieres eliminar este banner?')) {
    banners.splice(index, 1);
  }
};

// Watcher para la previsualización
watch(() => currentBanner.image_url, (newImageUrl, oldImageUrl) => {
    if(newImageUrl){
        console.log("Cargando imagen:", newImageUrl);
    }
});

</script>

<style scoped>
/* Estilos adicionales si los necesitas */
</style>