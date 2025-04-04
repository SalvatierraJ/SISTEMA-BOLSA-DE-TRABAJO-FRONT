<template>
  <div class="min-h-screen flex items-center justify-center flex-col px-4 sm:px-6 lg:px-8">
     <div class="w-full max-w-screen-xl">
 
         <div class="bg-white rounded-lg shadow-md p-4 mb-6">
             <div class="flex flex-col sm:flex-row items-center justify-end gap-32">
                 <div class="w-full sm:w-1/3 mb-2 sm:mb-0">
                     <button @click="IsVisible"
                         class="w-full bg-blue-500 hover:bg-blue-600 text-white font-semibold py-2 px-4 rounded-md transition duration-300">
                         Nueva Pasantia
                     </button>
                 </div>
                 <input class="mx-0 sm:mx-4 w-full sm:w-1/2 text-center py-2 px-4 border rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                     type="text" placeholder="Buscar Empresa" />
                 <button
                     class="w-full sm:w-1/4 bg-blue-500 hover:bg-blue-600 text-white font-semibold py-2 px-4 rounded-md transition duration-300">
                     Buscar
                 </button>
             </div>
         </div>
 
         <div class="fixed inset-0 z-50 overflow-auto bg-black bg-opacity-50" v-show="visible">
             <div
                 class="relative p-8 bg-white w-full max-w-lg mx-auto mt-12 rounded-xl shadow-2xl">
                 <svg @click="IsVisible" class="absolute top-4 right-4 w-8 h-8 cursor-pointer text-gray-600 hover:text-gray-800 transition duration-300" viewBox="0 0 24 24"
                     fill="none" xmlns="http://www.w3.org/2000/svg">
                     <path d="M18 6L6 18" stroke="currentColor" stroke-width="2" stroke-linecap="round" />
                     <path d="M6 6L18 18" stroke="currentColor" stroke-width="2" stroke-linecap="round" />
                 </svg>
                 <h2 class="text-3xl font-semibold mb-6 text-gray-800 text-center">Gestionar Trabajo</h2>
                 <form @submit.prevent="submitForm" class="space-y-6">
                  <div class="space-y-2">
                         <label for="name" class="block text-sm font-medium text-gray-700">Empresa</label>
                         <select type="text" v-model="company.name" required
                             class="w-full px-4 py-3 border rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 transition duration-300 shadow-inner" >
                            <option> Coca Cola</option>
                            <option> IBM</option>

                            </select>
                     </div>
                     <div class="space-y-2">
                         <label for="name" class="block text-sm font-medium text-gray-700">Titulo</label>
                         <input type="text" v-model="company.name" required
                             class="w-full px-4 py-3 border rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 transition duration-300 shadow-inner" />
                     </div>
                     <div class="space-y-2">
                         <label for="description" class="block text-sm font-medium text-gray-700">Descripción</label>
                         <textarea v-model="company.description" required rows="4"
                             class="w-full px-4 py-3 border rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 transition duration-300 shadow-inner"></textarea>
                     </div>
                     <button type="submit"
                         class="w-full py-3 px-6 bg-blue-600 hover:bg-blue-700 text-white font-semibold rounded-xl shadow-md flex items-center justify-center transition duration-300">
                         <svg xmlns="http://www.w3.org/2000/svg" class="h-6 w-6 mr-2" fill="none" viewBox="0 0 24 24"
                             stroke="currentColor">
                             <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
                                 d="M12 6v6m0 0v6m0-6h6m-6 0H6" />
                         </svg>
                         Guardar Pasantia
                     </button>
                 </form>
             </div>
         </div>
 
 
         <div class="overflow-x-auto">
           <table class="min-w-full bg-white rounded-2xl shadow-md">
               <thead class="bg-gray-100">
                   <tr>
                       <th scope="col"
                           class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                           
                       </th>
                       <th scope="col"
                           class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                           Empresa
                       </th>
                       <th scope="col"
                           class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                           Cargo
                       </th>
                       <th scope="col"
                           class="px-6 py-3 text-left text-xs font-medium text-blue-500 uppercase tracking-wider">
                           Descripcion
                       </th>
                       <th scope="col"
                           class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                           Postulantes
                       </th>
                   </tr>
               </thead>
               <tbody class="divide-y divide-gray-200">
                   <tr v-for="(company, index) in empresas" :key="index" class="hover:bg-gray-50 transition duration-300">
                       <td class="px-6 py-4 whitespace-nowrap">
                           <div class="flex items-center">
                               <div class="flex-shrink-0 h-10 w-10">
                                   <img :src="company.url" alt="logo" class="h-10 w-10 rounded-full" />
                               </div>
                           </div>
                       </td>
                       <td class="px-6 py-4 whitespace-nowrap">
                           <div class="text-sm font-medium text-gray-900">
                               {{ company.empresa }}
                           </div>
                       </td>
                       <td class="px-6 py-4 whitespace-nowrap">
                           <div class="text-sm text-gray-500">
                               {{ company.cargo }}
                           </div>
                       </td>
                       <td class="px-6 py-4 whitespace-nowrap">
                           <div class="text-sm text-blue-400 hover:underline">
                               {{ company.descripcion }}
                           </div>
                       </td>
                       <td class="px-6 py-4 whitespace-nowrap">
                           <div class="text-sm text-gray-500">
                               {{ company.postulantes }}
                           </div>
                       </td>
                   </tr>
               </tbody>
           </table>
         </div>
     </div>
 </div>
 </template>
 
 <script setup>
 import {ref, reactive} from 'vue';
     let empresa = {
       url: "https://upload.wikimedia.org/wikipedia/commons/thumb/c/ce/Coca-Cola_logo.svg/1200px-Coca-Cola_logo.svg.png",
       empresa: "Coca Cola",
       cargo: "Desarrollador Web",
       descripcion: "Encargarse de desarrollar nuestro sitio web",
       postulantes: 5
     }
     let empresas = [ ];
 
       for (let i = 0; i < 20; i++) {
         empresas.push(empresa);
       }
 
     let visible =  ref(false);
     let company =  {
         name: '',
         description: '',
       };
   function IsVisible() {
       visible.value = !visible.value;
     }
    function submitForm() {
       // Aquí puedes agregar la lógica para guardar la empresa
       console.log('Empresa guardada:', company);
       // Limpiar el formulario después de guardar
       company.name = '';
       company.description = '';
     }
 </script>
 <style scoped>

</style>