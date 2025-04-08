<template>
  <div class="bg-gray-100 min-h-80 flex justify-center items-center">
    <div class="bg-white w-full md:w-full m-5 rounded-xl shadow-xl overflow-hidden">
      <div class="relative h-48 overflow-hidden rounded-lg m-2"> 
        <div class="absolute inset-0 w-full h-32">
          <img
          src="https://images.unsplash.com/photo-1522199710521-72d69614c702?fit=crop&w=1200&q=80"
          alt="Banner de perfil"
          class="w-full h-full object-cover rounded-lg" />
        </div>
        
        <div class="absolute left-6 bottom-0 w-28 h-28 rounded-full overflow-hidden border-4 border-gray-200 shadow-md bg-white z-10">
          <img
            src="https://randomuser.me/api/portraits/women/44.jpg"
            alt="Foto de Perfil"
            class="w-full h-full object-cover"
          />
        </div>
        <div class="absolute bottom-1 left-32 ml-5 ">
          <p class="text-red-300">Usuario</p>
          <p class="">Contraseña</p>
        </div>

      </div>
      <div class=" grid grid-cols-1 md:grid-cols-2 p-4 md:p-6 space-y-2 md:space-y-4">
        <div class="bg-white p-2 md:p-4 rounded-lg shadow-md border border-gray-200 flex justify-between items-center">
          <p class="font-bold text-sm md:text-lg text-gray-700">Nombre:</p>
          <p class="text-xs md:text-gray-800 break-words">Diana Azuay</p>
        </div>
        <div class="bg-white p-2 md:p-4 rounded-lg shadow-md border border-gray-200 flex justify-between items-center">
          <p class="font-bold text-sm md:text-lg text-gray-700">Correo:</p>
          <p class="text-xs md:text-gray-800 break-words">diana.azuay@example.com</p>
        </div>
        <div class="bg-white p-2 md:p-4 rounded-lg shadow-md border border-gray-200 flex justify-between items-center">
          <p class="font-bold text-sm md:text-lg text-gray-700">Teléfono:</p>
          <p class="text-xs md:text-gray-800">78599472</p>
        </div>
        <div class="bg-white p-2 md:p-4 rounded-lg shadow-md border border-gray-200 flex justify-between items-center md:justify-start">
          <p class="font-bold text-sm md:text-lg text-gray-700">Carrera:</p>
          <p class="text-xs md:text-gray-800">Ingeniería Industrial</p>
        </div>
        <div class="bg-white p-2 md:p-4 rounded-lg shadow-md border border-gray-200 flex justify-between items-center">
          <p class="font-bold text-sm md:text-lg text-gray-700">Promedio:</p>
          <p class="text-xs md:text-gray-800">72</p>
        </div>
        <div class="bg-white p-2 md:p-4 rounded-lg shadow-md border border-gray-200 flex justify-between items-center">
          <p class="font-bold text-sm md:text-lg text-gray-700">Ubicación:</p>
          <p class="text-xs md:text-gray-800">Argentina</p>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
export default {
  name: 'ProfileCard'
}
</script>