<template>
  <div v-if="job">
    <!-- Hero Section -->
    <HeroSection
      :title="job.Title"
      :description="job.Subtitle"
      bannerType="custom"
      :bannerImage="job.Image"
      variant="normal"
      customClass="mb-8"
    />

    <div class="m-1">
      <section
        class="container mx-auto px-6 py-12 grid grid-cols-1 md:grid-cols-3 gap-8"
      >
        <!-- Contenido Principal -->
        <div class="md:col-span-2 bg-white p-6 rounded-lg shadow-lg">
          <h3 class="text-2xl font-bold text-gray-800">
            <i class="pi pi-briefcase" style="font-size: 1.5rem; color: #cf152d;"></i> Objetivo del Cargo
          </h3>
          <p class="text-gray-600 mt-2">{{ job.Description }}</p>

          <h3 class="text-2xl font-bold text-gray-800 mt-6"><i class="pi pi-bullseye" style="font-size: 1.5rem; color: #cf152d;"></i>  Requisitos</h3>
          <ul class="list-disc pl-6 text-gray-600">
            <li v-for="(item, index) in job.requisitos" :key="index">
              {{ item }}
            </li>
          </ul>

          <h3 class="text-2xl font-bold text-gray-800 mt-6">
            <i class="pi pi-bullseye" style="font-size: 1.5rem; color: #cf152d;"></i> Competencias Clave
          </h3>
          <ul class="list-disc pl-6 text-gray-600">
            <li v-for="(item, index) in job.competencias" :key="index">
               {{ item }}
            </li>
          </ul>
        </div>

        <!-- Sidebar -->
        <aside class="bg-white p-6 rounded-lg shadow-lg">
          <h3 class="text-xl font-bold text-gray-800">
            Detalles del Trabajo
          </h3>
          <ul class="mt-4 space-y-2 text-gray-600">
            <li><strong><i class="pi pi-calendar-minus" style="font-size: 1rem; color: #cf152d;"></i> Fecha de publicación:</strong> {{ job.Date }}</li>
            <li><strong><i class="pi pi-calendar-minus" style="font-size: 1rem; color: #cf152d;"></i> Fecha de caducidad:</strong> {{ job.EndDate }}</li>
            <li><strong><i class="pi pi-map-marker" style="font-size: 1rem; color: #cf152d;"></i> Ubicación:</strong> {{ job.Location }}</li>
            <li><strong><i class="pi pi-briefcase" style="font-size: 1rem; color: #cf152d;"></i> Tipo:</strong> {{ job.Tipo }}</li>
            <li><strong><i class="pi pi-building" style="font-size: 1rem; color: #cf152d;"></i> Empresa:</strong> {{ job.Company }}</li>
          </ul>

          <h3 class="text-xl font-bold text-gray-800 mt-6">Contacto</h3>
          <ul class="mt-4 space-y-2 text-gray-600">
            <li><i class="pi pi-phone" style="font-size: 1rem; color: #cf152d;"></i> <strong>Teléfono:</strong> {{ job.Telefono }}</li>
            <li>
              <i class="pi pi-envelope" style="font-size: 1rem; color: #cf152d;"></i> <strong>Correo:</strong>
              <a
                :href="'mailto:' + job.Correo"
                class="text-blue-500 underline"
                >{{ job.Correo }}</a
              >
            </li>
          </ul>

          <h3 class="text-xl font-bold text-gray-800 mt-6">
            <i class="pi pi-globe" style="font-size: 1rem; color: #cf152d;"></i> Redes Sociales
          </h3>
          <a
            :href="job.RedSocial"
            target="_blank"
            class="text-blue-500 hover:underline"
          >
            {{ job.RedSocial }}
          </a>
        </aside>
      </section>
    </div>
  </div>

  <div v-else class="text-center text-gray-500 text-lg mt-12">
    Cargando detalles del trabajo...
  </div>
</template>

<script>
import HeroSection from "@/components/user/UI/HeroSection.vue";
import useJobStore from "@/stores/jobsStore";

export default {
  name: "JobsDetail",
  components: {
    HeroSection,
  },
  data() {
    return {
      job: null,
    };
  },
  async mounted() {
    const id = parseInt(this.$route.params.id);

    const jobStore = useJobStore();
    const job = await jobStore.getJobById(id);
    if (!job) {
      console.warn("No se encontró el trabajo con ese ID");
      return;
    }
    try {
      const procesarCampo = (campo) => {
        if (!campo) return [];

        try {
          let parsed = JSON.parse(campo);

          if (typeof parsed === "string") {
            parsed = parsed.replace(/^\\"|\\\"$/g, "");
            return parsed.split(",").map((item) => item.trim());
          }
          if (Array.isArray(parsed)) {
            return parsed;
          }
          return [parsed];
        } catch (e) {
          if (typeof campo === "string") {
            return campo.split(",").map((item) => item.trim());
          }
          return [campo];
        }
      };

      this.job = {
        Title: job.Titulo,
        Subtitle: job.Duracion || "Duración no especificada",
        Description: job.Descripcion || "Sin descripción",
        requisitos: procesarCampo(job.Requisitos),
        competencias: procesarCampo(job.Competencia),
        Date: new Date(job.Fecha_Inicio).toLocaleDateString(),
        EndDate: new Date(job.Fecha_Fin).toLocaleDateString(),
        Location: job.Ubicacion || "No especificada",
        Tipo: job.Modalidad || "N/A",
        Company: job.empresa?.Nombre || "Empresa no registrada",
        Telefono: job.empresa?.Id_Telefono || "No Disponible",
        Correo: job.empresa?.Correo || "No disponible",
        RedSocial: job.empresa?.Direccion_Web || "#",
        Image: job.multimedia?.[0]?.Nombre || "/default.jpg",
      };
    } catch (err) {
      console.error("Error procesando los datos del trabajo:", err);
    }
  },
};
</script>

<style scoped></style>
