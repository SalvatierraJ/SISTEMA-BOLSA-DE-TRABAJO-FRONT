<template>
  <div class="content-father">
    <h3 class="text-3xl font-medium text-gray-700">Dashboard</h3>
    <div class="mt-4">
      <div class="flex flex-wrap -mx-6">
        <div class="w-full px-6 sm:w-1/2 xl:w-1/3">
          <div
            class="flex items-center px-5 py-6 bg-white rounded-2xl shadow-sm"
          >
            <div class="p-3  bg-opacity-75 rounded-2xl">
              <!-- SVG Icon -->
              <svg width="24" height="42" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
  <rect x="3" y="5" width="18" height="14" rx="2" stroke="#22c55e" stroke-width="2"/>
  <path d="M3 9H21" stroke="#22c55e" stroke-width="2" stroke-linecap="round"/>
  <path d="M12 13V15" stroke="#22c55e" stroke-width="2" stroke-linecap="round"/>
  <path d="M9 15H15" stroke="#22c55e" stroke-width="2" stroke-linecap="round"/>
</svg>
            </div>

            <div class="mx-5">
              <h4 class="text-2xl font-semibold text-gray-700">8,282</h4>
              <div class="text-gray-500">Empresas</div>
            </div>
          </div>
        </div>

        <div class="w-full px-6 mt-6 sm:w-1/2 xl:w-1/3 sm:mt-0">
          <div
            class="flex items-center px-5 py-6 bg-white rounded-2xl shadow-sm"
          >
            <div class="p-3 rounded-full">
              <!-- SVG Icon -->
              <svg width="24" height="30" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
  <circle cx="12" cy="8" r="4" fill="#22c55e" />
  <path d="M20 17.5C20 14.4624 16.4183 12 12 12C7.58172 12 4 14.4624 4 17.5C4 18.8807 5.11929 20 6.5 20H17.5C18.8807 20 20 18.8807 20 17.5Z" fill="#22c55e" />
</svg>
            </div>

            <div class="mx-5">
              <h4 class="text-2xl font-semibold text-gray-700">200,521</h4>
              <div class="text-gray-500">Estudiantes</div>
            </div>
          </div>
        </div>
        
        <!-- Otro componente-->
        <div class="w-full px-6 mt-20 mb-10 sm:w-1/2 xl:w-1/3 sm:mt-0 ">
          <div
            class="flex items-center px-5 py-6 bg-white rounded-2xl shadow-sm"
          >
            <div class="p-3 rounded-full">
              <!-- SVG Icon -->
              <svg width="24" height="30" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
  <circle cx="12" cy="8" r="4" fill="#22c55e" />
  <path d="M20 17.5C20 14.4624 16.4183 12 12 12C7.58172 12 4 14.4624 4 17.5C4 18.8807 5.11929 20 6.5 20H17.5C18.8807 20 20 18.8807 20 17.5Z" fill="#22c55e" />
</svg>
            </div>

            <div class="mx-5">
              <h4 class="text-2xl font-semibold text-gray-700">200,521</h4>
              <div class="text-gray-500">Estudiantes</div>
            </div>
          </div>
        </div>
        <!-- Otro componente-->
        <div class="w-full px-6 mt-6 sm:w-1/2 xl:w-1/3 xl:mt-0">
          <div
            class="flex items-center px-5 py-6 bg-white rounded-xl shadow-sm"
          >
            <div class="p-3  bg-opacity-75 rounded-full">
              <!-- SVG Icon -->
              <svg width="38" height="38" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
  <ellipse cx="12" cy="12" rx="11" ry="7" stroke="#22c55e" stroke-width="2" />
  <circle cx="12" cy="12" r="4" fill="#22c55e" />
</svg>
            </div>

            <div class="mx-5">
              <h4 class="text-2xl font-semibold text-gray-700">215</h4>
              <div class="text-gray-500">Visitas hoy</div>
            </div>
          </div>
        </div>
         <!-- Otro componente-->
         <div class="w-full px-6 mt-6 sm:w-1/2 xl:w-1/3 xl:mt-0">
          <div
            class="flex items-center px-5 py-6 bg-white rounded-xl shadow-sm"
          >
            <div class="p-3  bg-opacity-75 rounded-full">
              <!-- SVG Icon -->
              <svg width="38" height="38" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
  <ellipse cx="12" cy="12" rx="11" ry="7" stroke="#f97316" stroke-width="2" />
  <circle cx="12" cy="12" r="4" fill="#f97316" />
</svg>
            </div>

            <div class="mx-5">
              <h4 class="text-2xl font-semibold text-gray-700">505</h4>
              <div class="text-gray-500">Visitas este mes</div>
            </div>
          </div>
        </div>
         <!-- Otro componente-->
         <div class="w-full px-6 mt-6 sm:w-1/2 xl:w-1/3 xl:mt-0">
          <div
            class="flex items-center px-5 py-6 bg-white rounded-xl shadow-sm"
          >
            <div class="p-3  bg-opacity-75 rounded-full">
              <!-- SVG Icon -->
              <svg width="38" height="38" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
  <ellipse cx="12" cy="12" rx="11" ry="7" stroke="#ef4444" stroke-width="2" />
  <circle cx="12" cy="12" r="4" fill="#ef4444" />
</svg>
            </div>

            <div class="mx-5">
              <h4 class="text-2xl font-semibold text-gray-700">5005</h4>
              <div class="text-gray-500">Visitas esta semana</div>
            </div>
          </div>
        </div>
      </div>
    </div>

  
  </div>
</template>

<script lang="ts" setup>
import { defineComponent, ref } from "vue";
import { Bar } from 'vue-chartjs';


// Define the User type
interface User {
  name: string;
  email: string;
  title: string;
  title2: string;
  status: string;
  role: string;
}

// Initialize the user data
const testUser: User = {
  name: "John Doe",
  email: "john@example.com",
  title: "Ingenieria en sistemas",
  title2: "Ingeneiria en Sistemas",
  status: "Active",
  role: "Estudiante",
};

interface Pasantia {
  name: string;
  company: string;
  date: string;
  postulants: string;
}

// Crear un objeto de ejemplo para testUser
const Pasant: Pasantia = {
  name: "Desarrollador web",
  company: "Utepsa",
  date: "12/12/2021",
  postulants: "10"
};

interface empresa {
  name: string;
  email: string;
  status: string;
  role: string;
}

const testEmpresa: empresa = {
  name: "Utepsa",
  email: "empresa@empresa.com",
  status: "Active",
  role: "Insumos",
} 

const empresas = ref<empresa[]>([...Array(10).keys()].map(() => testEmpresa));
// Usar ref para crear la lista reactiva de pasantías
const pasantias = ref<Pasantia[]>([...Array(10).keys()].map(() => Pasant));

const users = ref<User[]>([...Array(10).keys()].map(() => testUser));

// Chart data and options
const chartData = {
  labels: ['Estudiantes', 'Empresas', 'Pasantias'],
  datasets: [{
    label: 'Utepsa',
    backgroundColor: [
      'rgba(255, 99, 132, 0.6)',
      'rgba(54, 162, 235, 0.6)',
      'rgba(255, 206, 86, 0.6)',
      'rgba(75, 192, 192, 0.6)',
      'rgba(153, 102, 255, 0.6)',
      'rgba(255, 159, 64, 0.6)',
    ],
    borderColor: [
      'rgba(255, 99, 132, 1)',
      'rgba(54, 162, 235, 1)',
      'rgba(255, 206, 86, 1)',
      'rgba(75, 192, 192, 1)',
      'rgba(153, 102, 255, 1)',
      'rgba(255, 159, 64, 1)',
    ],
    borderWidth: 1,
    data: [40, 20, 12, 39, 10, 20],
  }],
};

const chartOptions = {
  responsive: true
};
</script>

<style >
* {
  font-family: 'Inter', sans-serif;
  overflow-x: hidden;
}

.content-father {
  max-height: 100vh;
  overflow-y: scroll;
  overflow-x: hidden;
}
</style>
