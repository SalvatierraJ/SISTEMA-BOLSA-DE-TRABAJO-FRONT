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
        <section class="container mx-auto px-6 py-12 grid grid-cols-1 md:grid-cols-3 gap-8">
          <!-- Contenido Principal -->
          <div class="md:col-span-2 bg-white p-6 rounded-lg shadow-lg">
            <h3 class="text-2xl font-bold text-gray-800">🎯 Objetivo del Cargo</h3>
            <p class="text-gray-600 mt-2">{{ job.Description }}</p>
  
            <h3 class="text-2xl font-bold text-gray-800 mt-6">🔹 Requisitos</h3>
            <ul class="list-disc pl-6 text-gray-600">
              <li v-for="(item, index) in job.requisitos" :key="index">{{ item }}</li>
            </ul>
  
            <h3 class="text-2xl font-bold text-gray-800 mt-6">🔹 Competencias Clave</h3>
            <ul class="list-disc pl-6 text-gray-600">
              <li v-for="(item, index) in job.competencias" :key="index">📌 {{ item }}</li>
            </ul>
          </div>
  
          <!-- Sidebar -->
          <aside class="bg-white p-6 rounded-lg shadow-lg">
            <h3 class="text-xl font-bold text-gray-800">📌 Detalles del Trabajo</h3>
            <ul class="mt-4 space-y-2 text-gray-600">
              <li><strong>📅 Fecha de publicación:</strong> {{ job.Date }}</li>
              <li><strong>📅 Fecha de caducidad:</strong> {{ job.EndDate }}</li>
              <li><strong>📍 Ubicación:</strong> {{ job.Location }}</li>
              <li><strong>💼 Tipo:</strong> {{ job.Tipo }}</li>
              <li><strong>👥 Empresa:</strong> {{ job.Company }}</li>
            </ul>
  
            <h3 class="text-xl font-bold text-gray-800 mt-6">📞 Contacto</h3>
            <ul class="mt-4 space-y-2 text-gray-600">
              <li>📱 <strong>Teléfono:</strong> {{ job.Telefono }}</li>
              <li>📧 <strong>Correo:</strong>
                <a :href="'mailto:' + job.Correo" class="text-blue-500 underline">{{ job.Correo }}</a>
              </li>
            </ul>
  
            <h3 class="text-xl font-bold text-gray-800 mt-6">🌍 Redes Sociales</h3>
            <a :href="job.RedSocial" target="_blank" class="text-blue-500 hover:underline">
              {{ job.RedSocial }}
            </a>
          </aside>
        </section>
      </div>
    </div>
  
    <div v-else class="text-center text-gray-500 text-lg mt-12">Cargando detalles del trabajo...</div>
  </template>
  
  <script>
  import HeroSection from '@/components/user/UI/HeroSection.vue'
  
  export default {
    name: 'JobsDetail',
    components: {
      HeroSection
    },
    data() {
      return {
        job: null,
      }
    },
    async mounted() {
      const id = parseInt(this.$route.params.id)
  
      try {
        const response = await fetch('/data.json')
        const data = await response.json()
        this.job = data.job.find(item => item.Id === id)
      } catch (error) {
        console.error('Error al cargar los datos del trabajo:', error)
      }
    }
  }
  </script>
  
  <style scoped></style>
  