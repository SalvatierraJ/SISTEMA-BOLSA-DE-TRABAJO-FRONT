<!-- src/pages/internships/C_InternshipDetail.vue -->
<template>
    <div>
      <Header /> <!-- Agregamos el Header aquí -->
      <Navbar /> <!-- Agregamos el Navbar aquí -->
      <div class="content-container">
        <h1 class="text-3xl font-bold mb-4">{{ internship.title }}</h1>
        <img :src="internship.image" alt="Imagen de la pasantía" class="w-full h-auto mb-4">
        <p class="text-gray-700 text-base">{{ internship.description }}</p>
      </div>
      <Footer /> <!-- Agregamos el Footer aquí -->
    </div>
  </template>
  
  <script>
  import Header from '../common/C_Header.vue'; // Importamos el Header
  import Navbar from '../common/C_Navbar.vue'; // Importamos el Navbar
  import Footer from '../common/C_Footer.vue'; // Importamos el Footer
  
  export default {
    name: 'InternshipDetail',
    components: {
      Header,
      Navbar,
      Footer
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
  .content-container {
    margin: 1cm;
  }
  </style>