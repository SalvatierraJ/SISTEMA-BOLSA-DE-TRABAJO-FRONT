<template>
    <div class="my-8 ">
      <h2 class="text-red-600 text-2xl font-bold text-center mb-4">Preguntas Frecuentes</h2>
      <div class="space-y-4">
        <div 
          v-for="(faq, index) in faqs" 
          :key="index"
          @click="toggleFAQ(index)"
          :class="[
            'p-4 bg-white rounded-lg',
            isPreview ? 'shadow-lg flex items-start' : 'border-b border-slate-200 accordion-item mb-0 cursor-pointer'
          ]"
        >
          <!-- <font-awesome-icon icon="question-circle" class="text-blue-500 mr-4" /> -->
          <div class="w-full">
            <div :class="['font-semibold', { 'flex justify-between items-center': !isPreview }]">
              <h3>{{ faq.question }}</h3>
              <span v-if="!isPreview" :class="['transition-transform duration-300', { 'transform rotate-180': openIndexes.includes(index) }]">
                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 16 16" fill="currentColor" class="w-4 h-4">
                  <path fill-rule="evenodd" d="M11.78 9.78a.75.75 0 0 1-1.06 0L8 7.06 5.28 9.78a.75.75 0 0 1-1.06-1.06l3.25-3.25a.75.75 0 0 1 1.06 0l3.25 3.25a.75.75 0 0 1 0 1.06Z" clip-rule="evenodd" />
                </svg>
              </span>
            </div>
            <div 
              v-if="!isPreview"
              :class="['transition-all duration-300 ease-in-out', 
                { 'max-h-0 overflow-hidden': !openIndexes.includes(index), 
                  'max-h-screen bg-white text-black': openIndexes.includes(index) }
              ]"
            >
              <p class="text-sm text-gray-700 mt-2">{{ faq.answer }}</p>
            </div>
            <p v-else class="text-gray-700">{{ faq.answer }}</p>
          </div>
        </div>
      </div>
      <div v-if="isPreview" class="text-center mt-4">
        <router-link to="/faq" class="text-blue-500 hover:text-blue-700">más &gt;&gt;&gt;</router-link>
      </div>
    </div>
  </template>
  
  <script>
  export default {
    name: 'FAQ',
    props: {
      isPreview: {
        type: Boolean,
        default: false
      }
    },
    data() {
      return {
        openIndexes: [],
        faqs: [
          { 
            question: '¿Cómo puedo aplicar a una pasantía?',
            answer: 'Para aplicar a una pasantía, primero debes iniciar sesión con tu cuenta institucional. Luego, navega a la sección de pasantías, selecciona la que te interese y sigue las instrucciones proporcionadas para enviar tu solicitud.'
          },
          {
            question: '¿Qué documentos necesito para aplicar?',
            answer: 'Generalmente, necesitarás tu currículum actualizado y una carta de presentación. Algunas empresas pueden solicitar documentos adicionales como certificados académicos o cartas de recomendación.'
          },
          {
            question: '¿Puedo aplicar a más de una pasantía a la vez?',
            answer: 'Sí, puedes aplicar a múltiples pasantías simultáneamente. Te recomendamos personalizar tu solicitud para cada empresa para aumentar tus posibilidades de ser seleccionado.'
          }
        ]
      }
    },
    methods: {
      toggleFAQ(index) {
        if (this.isPreview) return;
        
        const position = this.openIndexes.indexOf(index);
        if (position === -1) {
          this.openIndexes.push(index);
        } else {
          this.openIndexes.splice(position, 1);
        }
      }
    }
  };
  </script>
  
  <style scoped>
  .accordion-item {
    transition: background-color 0.3s ease, color 0.3s ease;
  }
  
  .accordion-item:hover {
    background-color: #fafafa;
  }
  
  .shadow-lg {
    box-shadow: 0 4px 8px rgba(0, 0, 0, 0.1), 0 6px 20px rgba(0, 0, 0, 0.1);
  }
  </style>