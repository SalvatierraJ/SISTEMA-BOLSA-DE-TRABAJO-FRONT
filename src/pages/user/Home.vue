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

onMounted(async () => {
  try {
    await multimediaStore.fetchHeroIcons();
    const activeHero =multimediaStore.multimediaItems.find(item => item.Tipo === 'heroicon' && item.Estado === 'Activo');
    if (activeHero) {
      activeHeroImage.value = activeHero.Url;
    }
  } catch (error) {
    console.error('Error al cargar la imagen del hero:', error);
  }
});

const carouselVideos = [
  {
    title: 'Product Film',
    videoUrl: 'http://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ElephantsDream.mp4',
  },
  {
    title: 'Expert Review Highlights',
    videoUrl: 'http://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerEscapes.mp4',
  },
  {
    title: 'Introduction Film',
    videoUrl: 'http://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ElephantsDream.mp4',
  },
]

const videoPosters = ref({});

const captureVideoFrame = (videoElement, videoUrl) => {
  return new Promise((resolve) => {
    videoElement.addEventListener('loadeddata', () => {
      // Pausar el video en el primer frame
      videoElement.currentTime = 0;
      
      // Crear un canvas para capturar el frame
      const canvas = document.createElement('canvas');
      canvas.width = videoElement.videoWidth;
      canvas.height = videoElement.videoHeight;
      
      // Dibujar el frame en el canvas
      const ctx = canvas.getContext('2d');
      ctx.drawImage(videoElement, 0, 0, canvas.width, canvas.height);
      
      // Convertir el canvas a una URL de imagen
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
    numScroll: 3
  },
  {
    breakpoint: '768px',
    numVisible: 2,
    numScroll: 2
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
    />

    <section class="container mx-auto px-6 py-16 overflow-x-hidden">
      <LatestInternships />
    </section>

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
      <div class="max-w-4xl mx-auto aspect-video rounded-xl overflow-hidden shadow-2xl mb-12 w-full">
        <video controls class="w-full h-full object-cover">
          <source src="/videos/video.mp4" type="video/mp4" />
          Tu navegador no soporta el elemento de video.
        </video>
      </div>

      <!-- Carrusel de videos con PrimeVue -->
      <div class="w-full px-6">
        <Carousel :value="carouselVideos" :numVisible="3" :numScroll="1" :responsiveOptions="responsiveOptions"
          :circular="true" :autoplayInterval="3000" class="custom-carousel">
          <template #item="slotProps">
            <div class="flex flex-col items-center px-4">
              <div class="relative w-full aspect-video rounded-lg overflow-hidden shadow-lg">
                <video 
                  class="w-full h-full object-cover" 
                  controls
                  :poster="videoPosters[slotProps.data.videoUrl]"
                  @loadeddata="setupVideoPoster($event.target, slotProps.data.videoUrl)"
                  ref="videoRef"
                >
                  <source :src="slotProps.data.videoUrl" type="video/mp4">
                  Tu navegador no soporta el elemento de video.
                </video>
              </div>
              <p class="mt-4 text-lg font-semibold text-center text-gray-800">{{ slotProps.data.title }}</p>
            </div>
          </template>
        </Carousel>
      </div>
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
:deep(.p-carousel) {
  padding: 2rem 0;
}

:deep(.p-carousel .p-carousel-content) {
  padding: 0 2rem;
}

:deep(.p-carousel .p-carousel-indicators) {
  padding: 1rem;
}

:deep(.p-carousel .p-carousel-indicators .p-carousel-indicator.p-highlight button) {
  background: #3b82f6;
}

:deep(.p-carousel .p-carousel-indicators .p-carousel-indicator button) {
  background-color: #d1d5db;
  width: 2rem;
  height: 0.5rem;
  border-radius: 0.25rem;
  transition: background-color 0.2s;
}

:deep(.p-carousel .p-carousel-content .p-carousel-prev),
:deep(.p-carousel .p-carousel-content .p-carousel-next) {
  background: rgba(0, 0, 0, 0.5);
  color: white;
  width: 3rem;
  height: 3rem;
  border-radius: 50%;
  transition: background-color 0.2s;
  margin: 0 1rem;
}

:deep(.p-carousel .p-carousel-content .p-carousel-prev:hover),
:deep(.p-carousel .p-carousel-content .p-carousel-next:hover) {
  background: rgba(0, 0, 0, 0.7);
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

:deep(.p-carousel-item) {
  padding: 0 1rem;
}

:deep(.p-carousel-container) {
  max-width: 1400px;
  margin: 0 auto;
}
</style>