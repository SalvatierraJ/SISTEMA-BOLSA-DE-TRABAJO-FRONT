<!-- src/pages/internships/C_InternshipsList.vue -->
<template>
  <div>
    <p class="text-left mb-4 mt-4 px-4 text-lg font-normal">Existen 20 pasantías disponibles:</p>
    <div class="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-4">
      <InternshipCard v-for="internship in internships" :key="internship.id" :internship="internship" class="animate-fadeIn" />
    </div>
  </div>
</template>

<script>
import InternshipCard from './C_InternshipCard.vue';

export default {
  name: 'InternshipsList',
  components: {
    InternshipCard
  },
  props: {
    internships: {
      type: Array,
      required: true
    }
  }
};
</script>

<style scoped>
/* Estilos adicionales si los necesitas */
p {
  @apply text-left mb-4 mt-4 px-4 text-lg font-normal;
  font-weight: normal; /* Aseguramos que el peso de la fuente sea normal */
}
</style>