<template>
  <section class="w-full min-h-screen bg-white flex flex-col items-center justify-center px-4 py-10">
    <h2 class="text-2xl sm:text-3xl md:text-4xl font-bold text-red-600 mb-8 text-center">Testimonios de nuestros
      estudiantes</h2>

    <div class="grid gap-6 grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 max-w-screen-xl w-full">
      <TestimonialCard v-for="(testimonio, index) in testimonios" :key="testimonio.Id_Testimonio" :name="testimonio.usuario.personas[0].Nombre + ' ' + testimonio.usuario.personas[0].Apellido1 + ' ' + testimonio.usuario.personas[0].Apellido2"
        :title="testimonio.usuario.personas[0].estudiantes[0].carreras[0].Nombre " :image="testimonio.usuario.multimedia[0]?.Nombre || 'recurso no disponible'  " :headline="testimonio.Titulo"
        :review="testimonio.Comentario" :bg="getBgColor(index)" :textColor="getTextColor(index)"
        :class="getGridClass(index)" :quote="index === 0" />
    </div>
  </section>
</template>

<script setup>
import TestimonialCard from '@/components/user/UI/TestimonialItem.vue';
import { useTestimonioStore } from '@/stores/testimoniosStore';
import { ref, onMounted } from 'vue';

const testimoniosStore = useTestimonioStore();
const testimonios = ref([]);

const fetchTestimonios = async () => {
  try {
    await testimoniosStore.fetchTestimonios();
    testimonios.value = testimoniosStore.testimonio
      ?.filter(t => t.Estado === 'Activo')
      .slice(0, 5) || [];
  } catch (error) {
    console.error("Error al traer testimonios:", error);
    testimonios.value = [];
  }
};


onMounted(() => {
  fetchTestimonios();
});

const getGridClass = (index) => {
  const gridClasses = [
    'sm:col-span-2 lg:col-span-2',
    '',
    'lg:row-span-2',
    '',
    'sm:col-span-2 lg:col-span-2'
  ];
  return gridClasses[index] || '';
};

const getBgColor = (index) => {
  const colors = ['bg-red-700', 'bg-black', 'bg-white', 'bg-red-100', 'bg-gray-900'];
  return colors[index % colors.length];
};

const getTextColor = (index) => {
  const textColors = ['text-white', 'text-white', 'text-black', 'text-black', 'text-white'];
  return textColors[index % textColors.length];
};
</script>



<style scoped></style>
