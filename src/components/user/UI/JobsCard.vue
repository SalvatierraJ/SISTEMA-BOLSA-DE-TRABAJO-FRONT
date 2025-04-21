<template>
    <div class="bg-white rounded-lg shadow-md overflow-hidden transform transition hover:scale-105">
      <img :src="internship.Image" alt="Imagen Pasantía" class="w-full h-36 object-cover">
      
      <!-- Contenido -->
      <div class="flex flex-col flex-1 p-4">
        <h6 class="text-blue-500 font-semibold uppercase text-xs mb-1">{{ job.Subtitle }}</h6>
        <h4 class="text-lg font-bold text-gray-900 mb-2">{{ job.Title }}</h4>
        <p class="text-gray-600 text-sm mb-4">{{ job.Description }}</p>
  
        <!-- Pie: Empresa + botón -->
        <div class="flex items-center justify-between ">
          <span class="text-gray-500 text-sm">{{ job.Company }}</span>
          <router-link
            :to="`/jobs/${job.Id}`"
            class="bg-[#cf152d] text-white px-4 py-2 rounded-lg text-sm hover:bg-[#cf152d] transition"
          >
            Ver más
          </router-link>
        </div>
      </div>
    </div>
  </template>
  <script>
  export default {
    name: "JobCard",
    props: {
      job: {
        type: Object,
        required: true,
      },
    },
  };
  </script>
  
  <style scoped></style>
  