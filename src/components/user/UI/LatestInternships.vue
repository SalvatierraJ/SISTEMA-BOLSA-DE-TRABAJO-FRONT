<template>
  <div class="latest-internships">
    <h2 class="section-title">{{ title }}</h2>
    <div class="carousel-container">
      <Carousel
        :value="internships"
        :numVisible="3"
        :numScroll="1"
        :responsiveOptions="responsiveOptions"
        :circular="true"
        :autoplayInterval="30000"
        :showIndicators="true"
        :showNavigators="true"
      >
        <template #item="slotProps">
          <div class="internship-card">
            <div class="card-image">
              <img 
                :src="slotProps.data.multimedia?.[0]?.Nombre || 'https://picsum.photos/800/400?random=' + slotProps.data.Id" 
                :alt="slotProps.data.Titulo"
                class="image"
              />
              <div class="image-overlay">
                <span class="modalidad">{{ slotProps.data.Modalidad }}</span>
              </div>
            </div>
            <div class="card-content">
              <h3>{{ slotProps.data.Titulo }}</h3>
              <p class="company">
                <i class="pi pi-building"></i>
                {{ slotProps.data.empresa.Nombre }}
              </p>
              <p class="description">{{ slotProps.data.Descripcion }}</p>
              <div class="card-footer">
                <div class="info-row">
                  <span class="info-item">
                    <i class="pi pi-calendar"></i>
                    {{ slotProps.data.Duracion }}
                  </span>
                  <span class="info-item">
                    <i class="pi pi-money-bill"></i>
                    {{ slotProps.data.Salario }}
                  </span>
                </div>
                <Button 
                  label="Ver más" 
                  class="p-button-text view-more-button" 
                  @click="viewDetails(slotProps.data)"
                />
              </div>
            </div>
          </div>
        </template>
      </Carousel>
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted } from "vue";
import { useRouter } from "vue-router";
import Carousel from "primevue/carousel";
import Button from "primevue/button";
import { useInternshipStore } from "@/stores/InternshipStore";

const props = defineProps({
  title: {
    type: String,
    default: "Últimas Propuestas Laborales",
  },
});

const router = useRouter();
const internshipStore = useInternshipStore();
const internships = ref([]);

const responsiveOptions = ref([
  {
    breakpoint: "1024px",
    numVisible: 3,
    numScroll: 1,
  },
  {
    breakpoint: "768px",
    numVisible: 2,
    numScroll: 1,
  },
  {
    breakpoint: "560px",
    numVisible: 1,
    numScroll: 1,
  },
]);

const fetchInternships = async () => {
  try {
    await internshipStore.fetchInternships();
    internships.value = internshipStore.internships.slice(0, 5);
  } catch (error) {
    console.error("Error fetching internships:", error);
  }
};


const viewDetails = (job) => {
  router.push(`/jobs/${job.Id_Trabajo}`);
};

onMounted(() => {
  fetchInternships();
});
</script>

<style scoped>
.latest-internships {
  padding: 2rem 0;
  background-color: var(--surface-card);
}

.section-title {
  text-align: center;
  margin-bottom: 2rem;
  color: var(--text-color);
  font-size: 2rem;
  font-weight: 600;
}

.carousel-container {
  max-width: 1200px;
  margin: 0 auto;
  padding: 0 1rem;
}

.internship-card {
  margin: 0.5rem;
  background: var(--surface-card);
  border-radius: 12px;
  box-shadow: 0 4px 6px rgba(0, 0, 0, 0.1);
  transition: transform 0.3s ease;
  overflow: hidden;
}

.internship-card:hover {
  transform: translateY(-5px);
}

.card-image {
  position: relative;
  height: 200px;
  overflow: hidden;
}

.image {
  width: 100%;
  height: 100%;
  object-fit: cover;
  transition: transform 0.3s ease;
}

.internship-card:hover .image {
  transform: scale(1.05);
}

.image-overlay {
  position: absolute;
  top: 1rem;
  right: 1rem;
  background: rgba(0, 0, 0, 0.7);
  padding: 0.5rem 1rem;
  border-radius: 20px;
}

.modalidad {
  color: white;
  font-size: 0.875rem;
  font-weight: 500;
}

.card-content {
  padding: 1.5rem;
}

.card-content h3 {
  margin: 0 0 0.5rem 0;
  color: var(--text-color);
  font-size: 1.25rem;
  font-weight: 600;
}

.company {
  color: var(--primary-color);
  font-weight: 500;
  margin-bottom: 0.5rem;
  display: flex;
  align-items: center;
  gap: 0.5rem;
}

.description {
  color: var(--text-color-secondary);
  margin-bottom: 1rem;
  display: -webkit-box;
  -webkit-line-clamp: 3;
  -webkit-box-orient: vertical;
  overflow: hidden;
  line-height: 1.5;
}

.card-footer {
  display: flex;
  flex-direction: column;
  gap: 1rem;
  margin-top: 1rem;
}

.info-row {
  display: flex;
  justify-content: space-between;
  gap: 1rem;
}

.info-item {
  display: flex;
  align-items: center;
  gap: 0.5rem;
  color: var(--text-color-secondary);
  font-size: 0.875rem;
}

:deep(.p-carousel .p-carousel-indicators .p-carousel-indicator.p-highlight button) {
  background: #f31414;
}

:deep(.p-carousel .p-carousel-indicators .p-carousel-indicator button) {
  background-color: #d1d5db;
}

:deep(.p-carousel .p-carousel-prev),
:deep(.p-carousel .p-carousel-next) {
  background: var(--surface-card);
  color: var(--primary-color);
  border-radius: 50%;
  width: 2.5rem;
  height: 2.5rem;
  transition: background-color 0.3s ease;
  box-shadow: 0 2px 4px rgba(0, 0, 0, 0.1);
}

:deep(.p-carousel .p-carousel-prev:hover),
:deep(.p-carousel .p-carousel-next:hover) {
  background: var(--surface-hover);
}

.view-more-button {
  color: #cf152d !important;
  font-weight: 600;
  transition: all 0.3s ease;
}

.view-more-button:hover {
  color: #a01024 !important;
  background-color: rgba(207, 21, 45, 0.1) !important;
}

:deep(.p-button-text.view-more-button) {
  color: #cf152d !important;
}

:deep(.p-button-text.view-more-button:hover) {
  color: #a01024 !important;
  background-color: rgba(207, 21, 45, 0.1) !important;
}

@media (max-width: 768px) {
  .carousel-container {
    padding: 0 0.5rem;
  }
  
  .internship-card {
    margin: 0.25rem;
  }
  
  .card-content {
    padding: 1rem;
  }

  .card-image {
    height: 160px;
  }
}
</style>
