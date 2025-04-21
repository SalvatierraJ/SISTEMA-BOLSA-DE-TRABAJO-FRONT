<template>
    <div>
      <HeroSection />
  
      <!-- INFORMACIÓN GENERAL -->
      <section class="container mx-auto px-6 py-8">
        <div class="bg-white p-6 rounded-lg shadow-lg">
          <h3 class="text-2xl font-bold text-gray-800 mb-4">📌 Información General</h3>
          <div class="grid md:grid-cols-2 gap-6">
            <div>
              <p class="text-gray-700"><strong>📍 Dirección:</strong> {{ job.address }}</p>
              <p class="text-gray-700"><strong>📞 Teléfono:</strong> {{ job.phone }}</p>
              <p class="text-gray-700"><strong>📧 Correo:</strong> {{ job.mail }}</p>
              <p class="text-gray-700"><strong>🌍 Sitio Web:</strong> {{ job.website }}</p>
            </div>
            <div>
              <p class="text-gray-700"><strong>🏭 Industria Primaria:</strong> {{ job.primaryIndustry }}</p>
              <p class="text-gray-700"><strong>📢 Empleos Abiertos:</strong> {{ job.openJobs }}</p>
              <p class="text-gray-700"><strong>🔗 Redes Sociales:</strong> {{ job.socialNetworks }}</p>
            </div>
          </div>
        </div>
      </section>
  
      <!-- DESCRIPCIÓN -->
      <section class="container mx-auto px-6 py-8">
        <div class="bg-white p-6 rounded-lg shadow-lg">
          <h3 class="text-2xl font-bold text-gray-800 mb-4">📝 Acerca de la Empresa</h3>
          <p class="text-gray-600 leading-relaxed">{{ job.description_1 }}</p>
          <p class="text-gray-600 leading-relaxed mt-4">{{ job.description_2 }}</p>
          <p class="text-gray-600 leading-relaxed mt-4">{{ job.description_3 }}</p>
        </div>
      </section>
  
      <!-- TRABAJOS DISPONIBLES -->
      <section class="container mx-auto px-6 py-8">
        <h3 class="text-2xl font-bold text-gray-800 text-center mb-6">🎓 Trabajos Disponibles</h3>
        <div class="grid md:grid-cols-3 gap-8">
          <div
            v-for="job in jobs"
            :key="job.id"
            class="bg-white rounded-lg shadow-lg overflow-hidden transition transform hover:scale-105"
          >
            <img :src="internship.image" alt="Imagen Pasantía" class="w-full h-48 object-cover" />
            <div class="p-6">
              <h6 class="text-blue-500 font-semibold uppercase text-sm mb-2">{{ job.area }}</h6>
              <h4 class="text-xl font-bold text-gray-900 mb-4">{{ job.title }}</h4>
              <p class="text-gray-600">📅 Fecha de Publicación: {{ job.date }}</p>
              <p class="text-gray-600">📍 Ubicación: {{ job.location }}</p>
              <p class="text-gray-600">🕒 Tipo: {{ job.type }}</p>
              <div class="mt-4">
                <a href="#" class="bg-[#cf152d] text-white px-5 py-2 rounded-lg font-semibold text-sm hover:bg-[#cf152d] transition">
                  Postularme
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  </template>
  
  <script>
  import HeroSection from '../UI/HeroSection.vue';
  
  export default {
    name: 'JobsDetail',
    components: {
      HeroSection,
    },
    data() {
      return {
        company: {},
        jobs: [
          {
            id: 1,
            image: 'https://images.unsplash.com/photo-1598257006626-3b1d4d8d3b53?ixlib=rb-4.0.3&auto=format&fit=crop&w=1471&q=80',
            area: 'Agroindustria',
            title: 'Auxiliar Contable',
            date: '12/02/2025',
            location: 'Santa Cruz',
            type: 'Tiempo Completo',
          },
          {
            id: 2,
            image: 'https://images.unsplash.com/photo-1612197553891-b5eb6b7cfd7c?ixlib=rb-4.0.3&auto=format&fit=crop&w=1470&q=80',
            area: 'Tecnología',
            title: 'Desarrollador Web Jr.',
            date: '15/03/2025',
            location: 'Santa Cruz',
            type: 'Medio Tiempo',
          },
          {
            id: 3,
            image: 'https://images.unsplash.com/photo-1612197553891-b5eb6b7cfd7c?ixlib=rb-4.0.3&auto=format&fit=crop&w=1470&q=80',
            area: 'Tecnología',
            title: 'Desarrollador Web Jr.',
            date: '15/03/2025',
            location: 'Santa Cruz',
            type: 'Medio Tiempo',
          },
          // Agregá más pasantías si querés
        ],
      };
    },
    mounted() {
      const jobsId = this.$route.params.id;
      const jobs = [
        {
          id: 1,
          address: 'Parque Industrial - MZ 16, Santa Cruz',
          phone: '*911',
          mail: '*@gmail.com',
          website: 'inolsa.com.bo',
          primaryIndustry: 'Industria Alimentaria',
          openJobs: '1',
          socialNetworks: 'Linkedin | Facebook',
          description_1:
            'En Inolsa SRL trabajamos en la comercialización de granos de soya...',
          description_2:
            'En 2015, sumamos tecnología de punta para refinar aceite de soya...',
          description_3:
            'Si quieres formar parte de nuestro equipo, ¡únete y hagamos juntos la diferencia! 💪',
        },
      ];
      this.job = jobs.find((job) => job.id === parseInt(jobsId));
    },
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