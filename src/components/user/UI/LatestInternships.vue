<template>
  <h2 class="text-4xl font-bold text-gray-800 text-center mb-12">📢 Pasantías Disponibles</h2>
  <div class="grid grid-cols-1 p-4 overflow-hidden sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-4">
    <InternshipCard v-for="internship in internship" :key="internship.id" :internship="internship"
      class="animate-fadeIn" />
  </div>

</template>

<script>
import InternshipCard from './InternshipCard.vue';
export default {
  name: 'LatestInternships',
  components:{
    InternshipCard
  },
  data() {
    return {
      internship: []
    }
  },
  mounted() {
    fetch('/data.json') // Ruta al archivo JSON en la carpeta public
      .then(response => response.json())
      .then(data => {
        this.internship = data.Internship.slice(0, 6);
      })
      .catch(error => {
        console.error('Error al cargar las pasantías:', error);
      });
  },
}
</script>


<style scoped>
/* Estilos adicionales si los necesitas */
</style>