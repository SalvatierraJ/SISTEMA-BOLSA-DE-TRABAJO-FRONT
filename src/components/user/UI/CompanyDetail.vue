<script>
import HeroSection from "../UI/HeroSection.vue";
import JobsCard from "@/components/user/UI/JobsCard.vue";
import { useEmpresaStore } from "@/stores/companiesStore";
import 'primeicons/primeicons.css'
export default {
  name: "CompaniesDetail",
  components: {
    HeroSection,
    JobsCard,
  },
  data() {
    return {
      company: {},
      paginatedCompanies: [],
    };
  },
  async mounted() {
    const id = this.$route.params.id;
    const empresaStore = useEmpresaStore();
    const empresa = await empresaStore.getCompanyById(id);
    console.log("Empresa data:", empresa); 

    if (empresa) {
      this.company = {
        name: empresa.Nombre || "Sin nombre",
        address: empresa.Direccion || "Sin dirección",
        telefonos: empresa.telefonos || [],
        mail: empresa.Correo || "Sin correo",
        website: empresa.Direccion_Web || "-",
        primaryIndustry: empresa.sector?.Nombre || "Sin sector",
        openJobs: empresa.trabajos?.length || 0,
        socialNetworks: empresa.Redes_Sociales || "No disponible", // Manteniendo esta línea
        description_1: empresa.Descripcion || "No hay descripción disponible",
        description_2: empresa.Mision || "",
        description_3: empresa.Vision || "",
        logo: empresa.usuario?.multimedia?.length > 0
          ? empresa.usuario.multimedia[0].Nombre
          : "/default-logo.jpg",
          
      };

      this.paginatedCompanies = (empresa.trabajos || [])
        .filter((job) => job.Estado === "Activo")
        .map((job) => ({
          ...job,
          Requisitos: parseJSONString(job.Requisitos),
          Competencia: parseJSONString(job.Competencia),
        }));

      function parseJSONString(json) {
        try {
          const parsed = JSON.parse(json);
          return Array.isArray(parsed) ? parsed : [parsed];
        } catch {
          return [json];
        }
      }

      function getLogo(empresa) {
        if (empresa?.usuario?.multimedia?.length) {
          return empresa.usuario.multimedia[0].Nombre;
        }
        return "https://via.placeholder.com/64";
      }
    }
  },
};
</script>
<template>
  <div>
    <HeroSection
      :title="company.name"
      :subtitle="company.primaryIndustry || 'Sin sector'"
      :bannerImage="company.logo"
      class="mb-8"
    />
    <section class="container mx-auto px-6 py-8">
      <div class="bg-white p-6 rounded-lg shadow-lg">
        <h3 class="text-2xl font-bold text-gray-800 mb-4">
          Información General
        </h3>
        <div class="grid md:grid-cols-2 gap-6">
          <div>
            <p class="text-gray-700">
              <strong><i class="pi pi-map-marker" style="font-size: 1rem; color: #cf152d;"></i> Dirección:</strong> {{ company.address }}
            </p>
            <p class="text-gray-700">
              <strong><i class="pi pi-phone" style="font-size: 1rem; color: #cf152d;"></i> Teléfono:</strong>
              <span v-if="company.telefonos && company.telefonos.length">
                {{ company.telefonos.map(tel => tel.numero).join(', ') }}
              </span>
              <span v-else>No disponible</span>
            </p>
            <p class="text-gray-700">
              <strong><i class="pi pi-envelope" style="font-size: 1rem; color: #cf152d;"></i> Correo:</strong> {{ company.mail }}
            </p>
            <p class="text-gray-700">
              <strong><i class="pi pi-globe" style="font-size: 1rem; color: #cf152d;"></i> Sitio Web:</strong> {{ company.website }}
            </p>
          </div>
          <div>
            <p class="text-gray-700">
              <strong> <i class="pi pi-building" style="font-size: 1rem; color: #cf152d;" ></i> Industria Primaria:</strong>
              {{ company.primaryIndustry }}
            </p>
            <p class="text-gray-700">
              <strong><i class="pi pi-briefcase" style="font-size: 1rem; color: #cf152d;"></i> Empleos Abiertos:</strong> {{ company.openJobs }}
            </p>
            <p class="text-gray-700">
              <strong><i class="pi pi-globe" style="font-size: 1rem; color: #cf152d;"></i> Redes Sociales:</strong> 
              <span v-if="company.socialNetworks && company.socialNetworks.length">
                <a v-for="(redSocial, index) in company.socialNetworks" :key="index" :href="redSocial.enlace"
                  target="_blank" class="text-blue-500 hover:underline mr-2">
                  <i :class="'pi pi-' + redSocial.red.toLowerCase()"></i> {{ redSocial.red }}
                </a>
              </span>
              <span v-else>No disponible</span>
            </p>
          </div>
        </div>
      </div>
    </section>

    <section class="container mx-auto px-6 py-8">
      <div class="bg-white p-6 rounded-lg shadow-lg">
        <h3 class="text-2xl font-bold text-gray-800 mb-4">
          Acerca de la Empresa
        </h3>
        <p class="text-gray-600 leading-relaxed">{{ company.description_1 }}</p>
        <p class="text-gray-600 leading-relaxed mt-4">
          {{ company.description_2 }}
        </p>
        <p class="text-gray-600 leading-relaxed mt-4">
          {{ company.description_3 }}
        </p>
      </div>
    </section>

    <section class="container mx-auto px-6 py-8">
      <h3 class="text-2xl font-bold text-red-600 text-center mb-6">
        Trabajos/Pasantias Disponibles
      </h3>
      <div class="grid md:grid-cols-3 gap-8">
        <JobsCard
          v-for="job in paginatedCompanies"
          :key="job.Id_Trabajo"
          :job="job"
          class="animate-fadeIn"
        />
      </div>
    </section>
  </div>
</template>


<style scoped>
.content-container {
  margin: 1cm;
}

.company-detail {
  max-width: 64rem;
  /* max-w-4xl */
  margin-left: auto;
  margin-right: auto;
  padding: 1rem;
  background-color: white;
  border-radius: 0.375rem;
  box-shadow: 0 1px 2px rgba(0, 0, 0, 0.1);
}

.header {
  background-color: #3b82f6;
  /* bg-blue-500 */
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
  font-size: 1.125rem;
  /* text-lg */
  font-weight: 500;
  color: #374151;
  /* text-gray-700 */
  display: flex;
  align-items: center;
}

.detail-item p {
  color: #4b5563;
  /* text-gray-600 */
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