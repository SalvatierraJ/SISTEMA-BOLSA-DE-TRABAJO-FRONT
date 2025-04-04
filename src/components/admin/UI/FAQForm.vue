<template>
  <div class="min-h-screen flex  justify-center px-4 sm:px-6 lg:px-8">
    <div class="w-full max-w-screen-xl">

      <div class="bg-white rounded-lg shadow-md p-4 mb-6">
        <div class="flex flex-col sm:flex-row items-center justify-end gap-4">
          <div class="w-full sm:w-1/3 mb-2 sm:mb-0">
            <button @click="isVisible = !isVisible"
              class="w-full bg-blue-500 hover:bg-blue-600 text-white font-semibold py-2 px-4 rounded-md transition duration-300">
              Nueva Pregunta
            </button>
          </div>
          <input
            class="mx-0 sm:mx-4 w-full sm:w-1/2 text-center py-2 px-4 border rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
            type="text" placeholder="Buscar Pregunta" />
          <button
            class="w-full sm:w-1/4 bg-blue-500 hover:bg-blue-600 text-white font-semibold py-2 px-4 rounded-md transition duration-300">
            Buscar
          </button>
        </div>
      </div>

      <div class="fixed inset-0 z-50 overflow-auto bg-black bg-opacity-50" v-show="isVisible">
        <div
          class="relative p-8 bg-white w-full max-w-lg mx-auto mt-12 rounded-xl shadow-2xl">
          <svg @click="isVisible = !isVisible" class="absolute top-4 right-4 w-8 h-8 cursor-pointer text-gray-600 hover:text-gray-800 transition duration-300" viewBox="0 0 24 24"
            fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M18 6L6 18" stroke="currentColor" stroke-width="2" stroke-linecap="round" />
            <path d="M6 6L18 18" stroke="currentColor" stroke-width="2" stroke-linecap="round" />
          </svg>
          <h2 class="text-3xl font-semibold mb-6 text-gray-800 text-center">Gestionar Preguntas Frecuentes</h2>
          <form @submit.prevent="submitForm" class="space-y-6">
            <div class="space-y-2">
                <label for="question" class="block text-sm font-medium text-gray-700">Pregunta</label>
                <input type="text" v-model="faq.question" required
                    class="w-full px-4 py-3 border rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 transition duration-300 shadow-inner" />
            </div>

            <div class="space-y-2">
              <label for="answer" class="block text-sm font-medium text-gray-700">Respuesta</label>
              <textarea v-model="faq.answer" required rows="4"
                class="w-full px-4 py-3 border rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 transition duration-300 shadow-inner"></textarea>
            </div>
            <button type="submit"
              class="w-full py-3 px-6 bg-blue-600 hover:bg-blue-700 text-white font-semibold rounded-xl shadow-md flex items-center justify-center transition duration-300">
              <svg xmlns="http://www.w3.org/2000/svg" class="h-6 w-6 mr-2" fill="none" viewBox="0 0 24 24"
                stroke="currentColor">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
                  d="M12 6v6m0 0v6m0-6h6m-6 0H6" />
              </svg>
              Guardar Pregunta
            </button>
          </form>
        </div>
      </div>

      <div class="overflow-x-auto">
        <table class="min-w-full bg-white rounded-2xl shadow-md">
          <thead class="bg-gray-100">
            <tr>
              <th scope="col" class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                
              </th>
              <th scope="col"
                class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                Pregunta
              </th>
              <th scope="col"
                class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                Respuesta
              </th>
            </tr>
          </thead>
          <tbody class="divide-y divide-gray-200">
            <tr v-for="(faqItem, index) in faqs" :key="index" class="hover:bg-gray-50 transition duration-300">
              <td class="px-6 py-4 whitespace-nowrap">
                <div class="flex items-center">
                    <div class="flex-shrink-0 h-10 w-10">
                        <svg xmlns="http://www.w3.org/2000/svg" class="h-6 w-6 text-gray-400 hover:text-blue-500 cursor-pointer" fill="none" viewBox="0 0 24 24" stroke="currentColor" @click="editFaq(index)">
                            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15.232 5.232l3.536 3.536m-2.036-5.036a2.5 2.5 0 113.536 3.536L6.5 21.036H3v-3.572L16.732 3.732z" />
                        </svg>
                    </div>
                </div>
            </td>
              <td class="px-6 py-4 whitespace-nowrap">
                <div class="text-sm font-medium text-gray-900">
                  {{ faqItem.question }}
                </div>
              </td>
              <td class="px-6 py-4">  <div class="text-sm text-gray-500">
                  {{ faqItem.answer }}
                </div>
              </td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, reactive } from 'vue';

const isVisible = ref(false);

const faq = reactive({
  question: '',
  answer: '',
});

// Datos de ejemplo (reemplaza esto con tus datos reales)
const faqs = reactive([
  { question: '¿Cómo me registro?', answer: 'Ve a la página de registro y llena el formulario.' },
  { question: '¿Cómo recupero mi contraseña?', answer: 'Haz clic en "¿Olvidaste tu contraseña?" en la página de inicio de sesión.' },
  { question: '¿Cuál es la política de reembolso?', answer: 'Consulta nuestra política de reembolso en la sección de términos y condiciones.' },
]);

const submitForm = () => {
  faqs.push({ ...faq }); // Add the new FAQ
  faq.question = '';      // Clear form
  faq.answer = '';
  isVisible.value = false; // Hide form
  console.log('Pregunta guardada:', faqs);
};

const editFaq = (index) =>{
    faq.question = faqs[index].question;
    faq.answer = faqs[index].answer;
    faqs.splice(index, 1);
    isVisible.value = true;

}
</script>