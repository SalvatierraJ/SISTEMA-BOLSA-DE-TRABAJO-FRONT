<!-- src/pages/companies/C_CompaniesDetail.vue -->
<template>
    <div>
      <Navbar /> <!-- Agregamos el Navbar aquí -->
      <C_HeroSection />
      <section class="container mx-auto px-6 py-8">
        <div class="bg-white p-6 rounded-lg shadow-lg">
            <h3 class="text-2xl font-bold text-gray-800 mb-4">📌 Información General</h3>
            <div class="grid md:grid-cols-2 gap-6">
                <div>
                    <p class="text-gray-700"><strong>📍 Dirección:</strong> {{ company.address }} </p>
                    <p class="text-gray-700"><strong>📞 Teléfono:</strong> {{ company.phone }} </p>
                    <p class="text-gray-700"><strong>📧 Correo:</strong> {{ company.mail }} </p>
                    <p class="text-gray-700"><strong>🌍 Sitio Web:</strong> {{ company.website }} <a href="" class="text-blue-500 hover:underline"></a></p>
                </div>
                <div>
                    <p class="text-gray-700"><strong>🏭 Industria Primaria:</strong> {{ company.primaryIndustry }} </p>
                    <p class="text-gray-700"><strong>📢 Empleos Abiertos:</strong> {{ company.openJobs }} </p>
                    <p class="text-gray-700"><strong>🔗 Redes Sociales:</strong> {{ company.socialNetworks }} </p>
                </div>
            </div>
        </div>
    </section>
  
    <!-- DESCRIPCIÓN DE LA EMPRESA -->
    <section class="container mx-auto px-6 py-8">
        <div class="bg-white p-6 rounded-lg shadow-lg">
            <h3 class="text-2xl font-bold text-gray-800 mb-4">📝 Acerca de la Empresa</h3>
            <p class="text-gray-600 leading-relaxed"> {{ company.description_1 }} </p>
            <p class="text-gray-600 leading-relaxed mt-4"> {{ company.description_2 }} </p>
            <p class="text-gray-600 leading-relaxed mt-4"> {{ company.description_3 }} </p>
        </div>
    </section>
      <Footer /> <!-- Agregamos el Footer aquí -->
    </div>
  </template>
  
    
  <script>
  import Navbar from '../components/Navbar.vue'; // Importamos el Navbar
  import Footer from '../components/Footer.vue'; // Importamos el Footer
  import HeroSection from '../components/HeroSection.vue';
  export default {
    name: 'CompaniesDetail',
    components: {
      Header,
      Navbar,
      HeroSection,
      Footer
    },
    data() {
      return {
        company: {}
      };
    },
    mounted() {
      const companiesId = this.$route.params.id;
      // Aquí puedes hacer una llamada a la API para obtener los detalles de la pasantía
      // Por ahora, usaremos datos estáticos como ejemplo
      const companies = [
        { id: 1, address: 'Parque Industrial - MZ 16, Santa Cruz', phone: '*911', mail: '*@gmail.com', website: 'inolsa.com.bo', primaryIndustry:'Industria Alimentaria', openJobs:'1', socialNetworks:'Linkedin | Facebook', description_1:'En Inolsa SRL trabajamos en la comercialización de granos de soya a través de servicios de recepción, almacenamiento ,y maquila de soya, dándole un valor agregado al transformar la producción en harina integral y expeller de soya.', description_2:'En 2015, sumamos tecnología de punta para iniciar el proceso de refinación de aceite crudo de soya y lanzar nuestras marcas INOLSA y SELECTO, ofreciendo aceites de primera calidad fortificados con vitamina A.', description_3:'Si quieres formar parte de nuestro equipo, ¡únete y hagamos juntos la diferencia! 💪'},
        // Más pasantías...
      ];
      this.company = companies.find(company => company.id === parseInt(companiesId));
      console.log(this.company);
    }
  };
  </script>
  
  <style scoped>
  .content-container {
    margin: 1cm;
  }
  .company-detail {
      @apply max-w-4xl mx-auto p-4 bg-white rounded-md shadow-md;
    }
    
    .header {
      @apply bg-blue-500 text-white p-4 rounded-t-md;
    }
    
    .detail-item {
      @apply bg-white p-4 rounded-md shadow-sm;
    }
    
    .detail-item h2 {
      @apply text-lg font-medium text-gray-700 flex items-center;
    }
    
    .detail-item p {
      @apply text-gray-600 flex items-center mt-2;
    }
    
    .internships {
      @apply bg-white p-4 rounded-md shadow-sm mt-4;
    }
    
    .internships h2 {
      @apply text-lg font-medium text-gray-700 flex items-center;
    }
    
    .internship-card {
      @apply mt-2;
    }
  </style>
    
    