<template>
  <div class="bg-white rounded-lg shadow-lg p-3 text-center transition transform justify-between h-full hover:scale-105 flex flex-col">
    <div class="flex-1">
      <div class="flex flex-col items-center">
        <div class="w-full h-40">
          <img :src="company.logo" alt="Logo de la empresa" class="w-full h-full object-cover rounded-xl ">
        </div>
      </div>
      <div class="flex flex-col items-center mt-2">
        <h3 class="text-xl font-bold text-gray-800 mt-3">{{ company.name }}</h3>
      </div>
      <div class="flex flex-col items-center mt-2">
        <p class="text-gray-600">📌 Sector: {{ company.sector }}</p>
        <p class="text-gray-600">🎓 Pasantías Disponibles: <span class="font-semibold text-blue-600">{{ company.pasantias }}</span></p>
      </div>
    </div>
        <div class="flex justify-center mt-auto">
          <router-link :to="'/companies/' + company.id" :class="['mt-4 inline-block bg-[#cf152d] text-white px-4 py-2 rounded-lg hover:bg-[#cf152d] transition', isExpired ? 'grayscale' : '']">Ver detalles</router-link>
        </div>
    
  </div>
  </template>
  
  <script>
  export default {
    name: 'BusinessCard',
    props: {
      company: {
        type: Object,
        required: true
      }
    }
  }
  </script>