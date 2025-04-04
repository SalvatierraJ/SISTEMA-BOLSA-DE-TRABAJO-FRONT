<!-- src/pages/faq/C_FAQItem.vue -->
<template>
  <div @click="toggle" :class="['border-b border-slate-200 accordion-item mb-0 cursor-pointer rounded-lg', { 'bg-white text-black': isOpen }]">
    <div :class="['w-full flex justify-between items-center py-4 focus:outline-none rounded-lg', { 'bg-white text-black': isOpen }]">
      <span class="font-semibold"><font-awesome-icon icon="question-circle" class="text-blue-500 mr-4 ml-1" /> {{ faq.question }}</span>
      <span :class="['transition-transform duration-300', { 'transform rotate-180': isOpen }]">
        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 16 16" fill="currentColor" class="w-4 h-4">
          <path fill-rule="evenodd" d="M11.78 9.78a.75.75 0 0 1-1.06 0L8 7.06 5.28 9.78a.75.75 0 0 1-1.06-1.06l3.25-3.25a.75.75 0 0 1 1.06 0l3.25 3.25a.75.75 0 0 1 0 1.06Z" clip-rule="evenodd" />
        </svg>
      </span>
    </div>
    <div :class="['transition-all duration-300 ease-in-out', { 'max-h-0 overflow-hidden': !isOpen, 'max-h-screen bg-white text-black rounded-lg': isOpen }]">
      <div class="pb-5 text-sm px-2"> <!-- Añadimos padding aquí -->
        <p>{{ faq.answer }}</p>
      </div>
    </div>
  </div>
</template>

<script>
export default {
  name: 'FAQItem',
  props: {
    faq: {
      type: Object,
      required: true
    },
    isOpen: {
      type: Boolean,
      default: false
    }
  },
  methods: {
    toggle() {
      this.$emit('toggle');
    }
  }
};
</script>

<style scoped>
.accordion-item {
  transition: background-color 0.3s ease, color 0.3s ease;
}

.accordion-item:hover {
  background-color: #fafafa; /* Cambia este color según tus preferencias */
}

.bg-white {
  background-color: white;
}

.text-black {
  color: black;
}

.rounded-lg {
  border-radius: 0.5rem; /* Ajusta el valor según tus preferencias */
}

.px-2 {
  padding-left: 5px;
  padding-right: 5px;
}

.ml-1 {
  margin-left: 10px; /* Añadimos margen izquierdo de 3px */
}
</style>