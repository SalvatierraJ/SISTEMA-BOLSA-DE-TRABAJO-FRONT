<template>
  <div class="bg-white rounded-lg shadow-md overflow-hidden transform transition hover:scale-105">
    <img :src="safeJob.image" alt="Imagen Trabajo" class="w-full h-36 object-cover" />

    <!-- Contenido -->
    <div class="flex flex-col flex-1 p-4">
      <h6 class="text-blue-500 font-semibold uppercase text-xs mb-1">
        {{ safeJob.requisitos }}
      </h6>
      <h4 class="text-lg font-bold text-gray-900 mb-2">{{ safeJob.titulo }}</h4>
      <p class="text-gray-600 text-sm mb-4">{{ safeJob.descripcion }}</p>

      <div class="flex items-center justify-between">
        <span class="text-gray-500 text-sm">{{ safeJob.empresa }}</span>
        <router-link :to="safeJob.tipo === 'Pasantia' ? `/internships/${safeJob.id}` : `/jobs/${safeJob.id}`"
          class="bg-[#cf152d] text-white px-4 py-2 rounded-lg text-sm hover:bg-[#b01325] transition">
          {{ safeJob.tipo === 'Pasantia' ? 'Ver Pasantía' : 'Ver Trabajo' }}
        </router-link>
      </div>
    </div>
  </div>
</template>

<script>
export default {
  name: "JobsCard",
  props: {
    job: {
      type: Object,
      required: true,
    },
  },
  computed: {
    safeJob() {
      return {
        id: this.job.Id_Trabajo,
        titulo: this.job.Titulo || "Sin título",
        descripcion: this.job.Descripcion || "Sin descripción",
        requisitos: Array.isArray(this.job.Requisitos)
          ? this.job.Requisitos.join(", ")
          : this.job.Requisitos || "Ninguno",
        empresa: this.job.empresa?.Nombre || "Empresa no especificada",
        image:
          this.job.multimedia?.[0]?.Nombre || "/default-image.jpg",
        tipo: this.job.Tipo_Trabajo === "0" ? "Pasantia" : "Trabajo",
      };
    },
  },
};
</script>

<style scoped></style>
