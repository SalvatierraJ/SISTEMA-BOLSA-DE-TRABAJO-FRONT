<!-- src/home/C_FAQPreview.vue -->
<template>
    <div class="my-8">
      <h2 class="text-2xl font-bold text-center mb-4">Preguntas Frecuentes</h2>
      <div class="space-y-4">
        <div v-for="(faq, index) in faqs" :key="index" class="p-4 bg-white shadow-lg rounded-lg flex items-start">
          <font-awesome-icon icon="question-circle" class="text-blue-500 mr-4" />
          <div>
            <h3 class="font-semibold">{{ faq.question }}</h3>
            <p class="text-gray-700">{{ faq.answer }}</p>
          </div>
        </div>
      </div>
      <div class="text-center mt-4">
        <router-link to="/faq" class="text-blue-500 hover:text-blue-700">más &gt;&gt;&gt;</router-link>
      </div>
    </div>
  </template>
  
  <script>
  import FAQItem from '@/components/user/UI/FAQItem.vue';
  
  export default {
    name: 'FAQPreview',
    components: {
      FAQItem
    },
    data() {
      return {
        faqs: [
          { question: '¿Cómo puedo aplicar a una pasantía?', answer: 'Para aplicar a una pasantía, primero debes iniciar sesión con tu cuenta institucional. Luego, navega a la sección de pasantías, selecciona la que te interese y sigue las instrucciones proporcionadas para enviar tu solicitud.' },
          { question: '¿Qué documentos necesito para aplicar?', answer: 'Generalmente, necesitarás tu currículum actualizado y una carta de presentación. Algunas empresas pueden solicitar documentos adicionales como certificados académicos o cartas de recomendación.' },
          { question: '¿Puedo aplicar a más de una pasantía a la vez?', answer: 'Sí, puedes aplicar a múltiples pasantías simultáneamente. Te recomendamos personalizar tu solicitud para cada empresa para aumentar tus posibilidades de ser seleccionado.' },
        ]
      }
    }
  }
  </script>
  
  <style scoped>
  /* Añadimos una sombra externa a cada pregunta y respuesta agrupada */
  .shadow-lg {
    box-shadow: 0 4px 8px rgba(0, 0, 0, 0.1), 0 6px 20px rgba(0, 0, 0, 0.1);
  }
  </style>