<!-- src/pages/companies/CompaniesDetail.vue -->
<template>
  <div class="bg-gray-100">
    <Navbar /> <!-- Agregamos el Navbar aquí -->
    <HeroSection />
    <section class="container mx-auto px-6 py-8">
      <div class="bg-white p-6 rounded-lg shadow-lg">
        <h3 class="text-2xl font-bold text-gray-800 mb-4">📌 Información General</h3>
        <div class="grid md:grid-cols-2 gap-6">
          <div>
            <p class="text-gray-700"><strong>📍 Dirección:</strong> {{ company.address }} </p>
            <p class="text-gray-700"><strong>📞 Teléfono:</strong> {{ company.phone }} </p>
            <p class="text-gray-700"><strong>📧 Correo:</strong> {{ company.mail }} </p>
            <p class="text-gray-700"><strong>🌍 Sitio Web:</strong> {{ company.website }} <a href=""
                class="text-blue-500 hover:underline"></a></p>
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
import HeroSection from '../../user/UI/HeroSection.vue';
export default {
  name: 'CompaniesDetail',
  components: {
  HeroSection,
},
  data() {
    return {
      company: {}
    };
  },
  mounted() {
    const companiesId = parseInt(this.$route.params.id);
    // Aquí puedes hacer una llamada a la API para obtener los detalles de la pasantía
    // Por ahora, usaremos datos estáticos como ejemplo
    const companies = [
      { id: 1, address: 'Parque Industrial - MZ 16, Santa Cruz', phone: '*911', mail: '*@gmail.com', website: 'inolsa.com.bo', primaryIndustry: 'Industria Alimentaria', openJobs: '1', socialNetworks: 'Linkedin | Facebook', description_1: 'En Inolsa SRL trabajamos en la comercialización de granos de soya a través de servicios de recepción, almacenamiento ,y maquila de soya, dándole un valor agregado al transformar la producción en harina integral y expeller de soya.', description_2: 'En 2015, sumamos tecnología de punta para iniciar el proceso de refinación de aceite crudo de soya y lanzar nuestras marcas INOLSA y SELECTO, ofreciendo aceites de primera calidad fortificados con vitamina A.', description_3: 'Si quieres formar parte de nuestro equipo, ¡únete y hagamos juntos la diferencia! 💪' },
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
  max-width: 64rem; /* max-w-4xl */
  margin-left: auto;
  margin-right: auto;
  padding: 1rem;
  background-color: white;
  border-radius: 0.375rem;
  box-shadow: 0 1px 2px rgba(0, 0, 0, 0.1);
}

.header {
  background-color: #3b82f6; /* bg-blue-500 */
  color: white;
  padding: 1rem;
  border-top-left-radius: 0.375rem;
  border-top-right-radius: 0.375rem;
}

.detail-item {
  background-color: white;
  padding: 1rem;
  border-radius: 0.375rem;
  box-shadow: 0 1px 2px rgba(0, 0, 0, 0.05);
}

.detail-item h2 {
  font-size: 1.125rem; /* text-lg */
  font-weight: 500;
  color: #374151; /* text-gray-700 */
  display: flex;
  align-items: center;
}

.detail-item p {
  color: #4b5563; /* text-gray-600 */
  display: flex;
  align-items: center;
  margin-top: 0.5rem;
}

.internships {
  background-color: white;
  padding: 1rem;
  border-radius: 0.375rem;
  box-shadow: 0 1px 2px rgba(0, 0, 0, 0.05);
  margin-top: 1rem;
}

.internships h2 {
  font-size: 1.125rem;
  font-weight: 500;
  color: #374151;
  display: flex;
  align-items: center;
}

.internship-card {
  margin-top: 0.5rem;
}
</style>