<!-- src/pages/internships/C_InternshipDetail.vue -->
<template>
    <div>
      <Navbar /> <!-- Agregamos el Navbar aquí -->
      <div class="m-1">
        <h1 class="text-3xl font-bold mb-4">{{ internship.title }}</h1>
        <img :src="internship.image" alt="Imagen de la pasantía" class="w-full h-auto mb-4">
        <p class="text-gray-700 text-base">{{ internship.description }}</p>
      </div>
      <FooterC /> <!-- Agregamos el Footer aquí -->
    </div>
  </template>
  
  <script>
  import Navbar from '@/components/user/UI/Nabvar.vue'; // Importamos el Navbar
  import FooterC from '@/components/user/UI/Footer.vue'; 

  export default {
    name: 'InternshipDetail',
    components: {
      Navbar,
      FooterC
    },
    data() {
      return {
        internship: {}
      };
    },
    mounted() {
      const internshipId = this.$route.params.id;
      // Aquí puedes hacer una llamada a la API para obtener los detalles de la pasantía
      // Por ahora, usaremos datos estáticos como ejemplo
      const internships = [
        { id: 1, title: 'Desarrollador Frontend', description: 'Trabaja con tecnologías modernas en un entorno ágil.', image: 'https://www.quois.com/wp-content/uploads/2021/07/Las-fases-del-desarrollo-de-una-web.jpg' },
        { id: 2, title: 'Analista de Datos', description: 'Analiza grandes volúmenes de datos para obtener insights.', image: 'https://www.quois.com/wp-content/uploads/2021/07/Las-fases-del-desarrollo-de-una-web.jpg' },
        // Más pasantías...
      ];
      this.internship = internships.find(internship => internship.id === parseInt(internshipId));
    }
  };
  </script>
  
  <style scoped>
  </style>