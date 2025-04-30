<template>
 <section class="w-full min-h-screen bg-white flex flex-col items-center justify-center px-4 py-10">
    <h2 class="text-2xl sm:text-3xl md:text-4xl font-bold text-red-700 mb-8 text-center">Testimonios de nuestros estudiantes</h2>
    <div class="grid gap-6 grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 max-w-screen-xl w-full">
      <TestimonialCard
        bg="bg-red-700"
        textColor="text-white"
        :quote="true"
        name="Camila Rojas"
        title="Estudiante de Ingeniería Comercial"
        image="https://randomuser.me/api/portraits/women/65.jpg"
        headline="Gracias a la bolsa de trabajo, tuve mi primera entrevista"
        review="UTEPSA me dio las herramientas, y la bolsa de trabajo me conectó con empresas reales. Hoy estoy haciendo prácticas en una consultora reconocida. ¡Una experiencia invaluable!"
        class="sm:col-span-2 lg:col-span-2"
      />

      <TestimonialCard
        bg="bg-black"
        textColor="text-white"
        name="Luis Fernando Pérez"
        title="Estudiante de Sistemas"
        image="https://randomuser.me/api/portraits/men/22.jpg"
        headline="Me postulé sin esperanzas... y quedé contratado"
        review="Había enviado muchos currículums sin respuesta. Gracias al sistema de postulaciones de la universidad, logré una entrevista y ahora trabajo medio tiempo en una startup."
      />

      <TestimonialCard
        bg="bg-white"
        textColor="text-black"
        name="Tatiana Vargas"
        title="Estudiante de Derecho"
        image="https://randomuser.me/api/portraits/women/42.jpg"
        headline="Ahora puedo trabajar y estudiar sin complicaciones"
        review="La plataforma me permitió elegir ofertas compatibles con mis horarios. Hoy trabajo en un estudio jurídico gracias al apoyo de UTEPSA."
        class="lg:row-span-2"
      />

      <TestimonialCard
        bg="bg-red-100"
        textColor="text-black"
        name="Jorge Suárez"
        title="Estudiante de Marketing"
        image="https://randomuser.me/api/portraits/men/14.jpg"
        headline="La bolsa me ayudó a encontrar experiencia real"
        review="Conseguir una pasantía no es fácil, pero gracias a esta plataforma ya estoy aplicando lo aprendido en clases dentro de una agencia digital."
      />

      <TestimonialCard
        bg="bg-gray-900"
        textColor="text-white"
        name="Valeria Mendoza"
        title="Estudiante de Psicología"
        image="https://randomuser.me/api/portraits/women/31.jpg"
        headline="Nunca pensé que encontrar un trabajo fuera tan fácil"
        review="Todo fue muy intuitivo, desde subir mi CV hasta postularme. Me llamaron en menos de una semana. La bolsa de trabajo UTEPSA realmente funciona."
        class="sm:col-span-2 lg:col-span-2"
      />
    </div>
  </section>
</template>

<script setup>
import TestimonialCard from '@/components/user/UI/TestimonialItem.vue';
</script>

<style scoped>
</style>
