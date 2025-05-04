<!-- src/pages/home/P_Home.vue -->
<script setup>
import HeroSection from '@/components/user/UI/HeroSection.vue';
import LatestInternships from '@/components/user/UI/LatestInternships.vue';
import TestimonialsPage from '@/components/user/UI/TestimonialsPage.vue';
import FAQ from '@/components/user/UI/FAQ.vue';
import { ref, onMounted } from 'vue'
import Carousel from 'primevue/carousel';
import { useMultimediaStore } from '@/stores/MultimediaStore';

const multimediaStore = useMultimediaStore();
const activeHeroImage = ref('');
const mainVideo = ref(null);
const carouselVideos = ref([]);
const videoPosters = ref({});

onMounted(async () => {
  try {
    await multimediaStore.fetchHeroIcons();
    await multimediaStore.fetchVideos();
    
    // Cargar hero icon
    const activeHero = multimediaStore.multimediaItems.filter(item => item.Estado == "Activo" && item.Tipo === 'heroicon');
    
    if (activeHero) {
      activeHeroImage.value = activeHero.map(item => item.Nombre);
    }
    
    // Cargar videos
    const activeVideos = multimediaStore.multimediaItems.filter(item => item.Tipo === 'Video' && item.Estado === 'Activo');
    
    // Seleccionar video principal aleatorio
    if (activeVideos.length > 0) {
      const randomIndex = Math.floor(Math.random() * activeVideos.length);
      mainVideo.value = activeVideos[randomIndex];
    }

    // Configurar videos para el carrusel
    carouselVideos.value = activeVideos.map(video => ({
      title: video.Titulo,
      videoUrl: video.Nombre,
      description: video.Descripcion
    }));

  } catch (error) {
    console.error('Error al cargar los datos:', error);
  }
});

const captureVideoFrame = (videoElement, videoUrl) => {
  return new Promise((resolve) => {
    videoElement.addEventListener('loadeddata', () => {
      videoElement.currentTime = 0;
      const canvas = document.createElement('canvas');
      canvas.width = videoElement.videoWidth;
      canvas.height = videoElement.videoHeight;
      const ctx = canvas.getContext('2d');
      ctx.drawImage(videoElement, 0, 0, canvas.width, canvas.height);
      const posterUrl = canvas.toDataURL('image/jpeg');
      videoPosters.value[videoUrl] = posterUrl;
      resolve(posterUrl);
    });
  });
};

const setupVideoPoster = (videoElement, videoUrl) => {
  if (!videoPosters.value[videoUrl]) {
    captureVideoFrame(videoElement, videoUrl);
  }
};

const selectedVideo = ref(null)
const showModal = ref(false)

const openVideoModal = (video) => {
  selectedVideo.value = video
  showModal.value = true
}

const closeModal = () => {
  showModal.value = false
  selectedVideo.value = null
}

const responsiveOptions = ref([
  {
    breakpoint: '1024px',
    numVisible: 3,
    numScroll: 1
  },
  {
    breakpoint: '768px',
    numVisible: 2,
    numScroll: 1
  },
  {
    breakpoint: '560px',
    numVisible: 1,
    numScroll: 1
  }
]);
</script>
<template>
  <div>
    <HeroSection 
      title="¡Consigue una pasantía con empresas líderes!"
      description="Desarrolla tus habilidades con el respaldo de grandes empresas aliadas a UTEPSA."
      bannerType="custom"
      :showButton="true" 
      buttonLink="/internships"
      buttonText="Ver Pasantías Disponibles" 
      variant="fullscreen" 
      :bannerImage="activeHeroImage"
    />



    <section class="max-w-7xl mx-auto px-4 py-16 flex flex-col items-center">
      <!-- Texto explicativo -->
      <div class="flex flex-col md:flex-row items-center text-center md:text-left mb-12 md:max-w-5xl">
        <h2 class="text-4xl font-extrabold text-gray-900 leading-tight w-full md:w-[177%] md:pr-8">
          ¿Cómo funciona nuestra bolsa de trabajo?
        </h2>
        <p class="mt-4 text-gray-600 md:mt-0">
          Nuestra plataforma es tan accesible como llevarla en tu bolsillo. Desde cualquier lugar, puedes buscar,
          postularte y gestionar tus oportunidades profesionales.

          Con solo unos clics, accedes a cientos de pasantías y empleos diseñados para adaptarse a tu perfil académico y
          profesional.

          <br /><br />
          Si parece que reinventamos la forma de conectar talento y oportunidades, es porque lo hicimos. Hoy, nuestra
          bolsa de trabajo es una verdadera declaración de innovación.
        </p>
      </div>

      <!-- Video principal -->
      <div v-if="mainVideo" class="max-w-4xl mx-auto aspect-video rounded-xl overflow-hidden shadow-2xl mb-12 w-full main-video">
        <video controls class="w-full h-full object-cover">
          <source :src="mainVideo.Nombre" type="video/mp4" />
          Tu navegador no soporta el elemento de video.
        </video>
      </div>

      <!-- Carrusel de videos con PrimeVue -->
      <div v-if="carouselVideos.length > 0" class="w-full px-6">
        <Carousel 
          :value="carouselVideos" 
          :numVisible="3" 
          :numScroll="1" 
          :responsiveOptions="responsiveOptions"
          :circular="true" 
          :autoplayInterval="30000" 
          :showIndicators="true"
          :showNavigators="true"
          class="custom-carousel"
        >
          <template #item="slotProps">
            <div class="flex flex-col items-center px-4">
              <div class="relative w-full aspect-video rounded-lg overflow-hidden shadow-lg carousel-video">
                <video 
                  class="w-full h-full object-cover" 
                  controls
                  :poster="videoPosters[slotProps.data.videoUrl]"
                  @loadeddata="setupVideoPoster($event.target, slotProps.data.videoUrl)"
                >
                  <source :src="slotProps.data.videoUrl" type="video/mp4">
                  Tu navegador no soporta el elemento de video.
                </video>
              </div>
              <p class="mt-4 text-lg font-semibold text-center text-gray-800">{{ slotProps.data.title }}</p>
              <p class="mt-2 text-sm text-center text-gray-600">{{ slotProps.data.description }}</p>
            </div>
          </template>
        </Carousel>
      </div>
    </section>

    <section class="bg-white py-16">
    <div class="max-w-6xl mx-auto px-4 grid gap-10 md:grid-cols-3 text-center">
      <div class="bg-gray-100 rounded-lg shadow-md p-8 hover:shadow-xl transition">
        <i class="pi pi-briefcase text-4xl text-red-600 mb-4"></i>
        <h3 class="text-xl font-bold text-gray-800 mb-2">Oportunidades Diversas</h3>
        <p class="text-gray-600">Encuentra pasantías y trabajos en diferentes sectores y modalidades</p>
      </div>

      <div class="bg-gray-100 rounded-lg shadow-md p-8 hover:shadow-xl transition">
        <i class="pi pi-users text-4xl text-red-600 mb-4"></i>
        <h3 class="text-xl font-bold text-gray-800 mb-2">Empresas Líderes</h3>
        <p class="text-gray-600">Conecta con las mejores empresas del mercado laboral</p>
      </div>

      <div class="bg-gray-100 rounded-lg shadow-md p-8 hover:shadow-xl transition">
        <i class="pi pi-chart-line text-4xl text-red-600 mb-4"></i>
        <h3 class="text-xl font-bold text-gray-800 mb-2">Desarrollo Profesional</h3>
        <p class="text-gray-600">Impulsa tu carrera con experiencias prácticas y valiosas</p>
      </div>
    </div>
  </section>

    <section class="container mx-auto px-6 py-16 overflow-x-hidden">
      <LatestInternships />
    </section>
    <section class="h-1/2">
      <TestimonialsPage />
    </section>
    <div class="content-container">
      <FAQ />
    </div>
  </div>
</template>
<style scoped>
.modal-enter-active,
.modal-leave-active {
  transition: opacity 0.3s ease;
}

.modal-enter-from,
.modal-leave-to {
  opacity: 0;
}

/* Estilos para el video principal */
.main-video video {
  max-height: none;
  height: 100%;
}

/* Estilos para los videos del carrusel */
.carousel-video video {
  max-height: 150px;
}

:deep(.p-carousel) {
  padding: 1rem 0;
  overflow: hidden;
}

:deep(.p-carousel .p-carousel-content) {
  padding: 0;
  overflow: hidden;
}

:deep(.p-carousel .p-carousel-container) {
  overflow: hidden;
  padding: 0;
  margin: 0;
}

:deep(.p-carousel .p-carousel-items-container) {
  transition: transform 0.5s ease-in-out;
  display: flex;
  gap: 0;
}

:deep(.p-carousel-item) {
  padding: 0;
  max-width: 100%;
  margin: 0;
  opacity: 1;
  transition: opacity 0.3s ease;
  flex: 0 0 33.333%;
}

:deep(.p-carousel .p-carousel-indicators) {
  padding: 0.5rem;
  margin-top: 1rem;
}

:deep(.p-carousel .p-carousel-indicators .p-carousel-indicator.p-highlight button) {
  background: #f31414;
}

:deep(.p-carousel .p-carousel-indicators .p-carousel-indicator button) {
  background-color: #d1d5db;
  width: 1.5rem;
  height: 0.25rem;
  border-radius: 0.25rem;
  transition: background-color 0.2s;
}

:deep(.p-carousel .p-carousel-content .p-carousel-prev),
:deep(.p-carousel .p-carousel-content .p-carousel-next) {
  background: rgba(0, 0, 0, 0.5);
  color: white;
  width: 2rem;
  height: 2rem;
  border-radius: 50%;
  transition: background-color 0.2s;
  margin: 0 0.5rem;
}

:deep(.p-carousel .p-carousel-content .p-carousel-prev:hover),
:deep(.p-carousel .p-carousel-content .p-carousel-next:hover) {
  background: rgba(0, 0, 0, 0.7);
}

:deep(.p-carousel-container) {
  max-width: 1000px;
  margin: 0 auto;
  padding: 0;
}

.carousel-video {
  width: 100%;
  height: 150px;
  overflow: hidden;
}

.carousel-video video {
  width: 100%;
  height: 100%;
  object-fit: cover;
}

video {
  background-color: #000;
  border-radius: 0.5rem;
  transition: all 0.3s ease;
}

video:hover {
  transform: scale(1.02);
}

video:not([poster]) {
  background: linear-gradient(45deg, #1a1a1a, #2a2a2a);
}


</style>