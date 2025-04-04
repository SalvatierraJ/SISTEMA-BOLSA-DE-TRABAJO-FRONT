<!-- src\components\users\UI\InternshipCard.vue -->
<template>
  <div class="bg-gray-10 min-h-0">
    <div class="flex flex-row gap-4">
      <div class="relative" style="padding: 1rem; overflow: visible">
        <div
          class="bg-white border-2 rounded-lg w-48 shadow-md transition-transform transform hover:scale-105 hover:shadow-xl duration-300"
          style="margin-bottom: 2rem"
        >
          <div class="flex justify-center items-center">
            <img
              :src="internship.image"
              alt="Imagen de la pasantía"
              class="w-48 h-48 object-cover rounded-t-lg"
              :class="{ grayscale: isExpired }"
            />
          </div>
          <span
            :class="[
              'font-bold text-left pl-4 pt-4 text-xs',
              isExpired ? 'text-red-600' : 'text-green-600',
            ]"
          >
            {{ isExpired ? "VENCIDO" : "VIGENTE" }}
          </span>
          <div class="text-center"></div>
          <h2
            class="my-2 font-black text-center text-sm leading-tight overflow-hidden"
          >
            {{ internship.title }}
          </h2>
          <h3
            :class="[
              'my-2 text-sm text-center leading-tight',
              isExpired ? 'text-red-600 grayscale' : 'text-orange-700',
            ]"
          >
            {{ internship.subtitle }}
          </h3>
          <p class="my-2 text-center leading-tight text-sm text-gray-500">
            {{ internship.descriptionDate }}
          </p>
          <p class="my-2 text-center leading-tight text-sm text-gray-500">
            {{ internship.descriptionEndDate }}
          </p>
          <p class="my-2 text-center leading-tight text-sm text-gray-500">
            {{ internship.descriptionLocation }}
          </p>
          <p class="my-2 text-center leading-tight text-sm text-gray-500">
            {{ internship.descriptionTime }}
          </p>
          <div class="flex justify-center">
            <router-link
              :to="'/internships/' + internship.id"
              :class="[
                'my-2 bg-red-700 border rounded-lg text-white px-6 py-2',
                isExpired ? 'grayscale' : '',
              ]"
              >Ver detalles</router-link
            >
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
export default {
  name: "InternshipCard",
  props: {
    internship: {
      type: Object,
      required: true,
    },
  },
  computed: {
    isExpired() {
      const today = new Date();
      const expirationDate = new Date(
        this.internship.descriptionEndDate.replace("Expiración: ", "")
      );
      return today > expirationDate;
    },
  },
};
</script>

<style scoped>
/* Estilos adicionales si los necesitas */
.relative {
  padding: 1rem; /* Espacio fijo alrededor de la tarjeta */
  overflow: visible; /* Permite que la sombra se muestre completamente */
}
h2 {
  white-space: nowrap; /* Evita el desbordamiento del texto */
  overflow: hidden; /* Oculta el desbordamiento */
  text-overflow: ellipsis; /* Agrega puntos suspensivos si el texto es demasiado largo */
}
.grayscale {
  filter: grayscale(100%);
}
</style>
