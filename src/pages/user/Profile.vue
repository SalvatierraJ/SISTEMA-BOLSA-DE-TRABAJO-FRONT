<template>
  <div class="bg-gray-100 h-full flex justify-center items-center">
    <div class="bg-white w-full h-full my-10 mx-2 rounded-xl shadow-xl overflow-hidden md:mx-25">

      <div class="relative h-48 overflow-hidden rounded-lg m-2 pb-10">
        <div class="absolute inset-0 w-full h-35 group cursor-pointer">
          <img  
          :src="bannerImage" 
          alt="Banner de perfil"
          class="banner-image w-full h-full object-cover rounded-lg" />
          <div class="absolute inset-0 flex items-center justify-center bg-black opacity-0 group-hover:opacity-50 transition-opacity duration-300 rounded-lg">
            <span class="text-white text-sm font-semibold">Cambiar banner</span>
          </div>
          <input type="file" accept="image/*" class="absolute inset-0 w-full h-full opacity-0"
            @change="handleBannerImageChange" />
        </div>

        <div class="absolute left-7 bottom-0 w-28 h-28 rounded-full overflow-hidden border-4 border-gray-200 shadow-md bg-white z-10 ml-2 group cursor-pointer">
          <img 
          :src="profileImage" 
          alt="Foto de Perfil" 
          class="profile-image w-full h-full object-cover" />
          <div
            class="absolute inset-0 flex items-center justify-center bg-black opacity-0 group-hover:opacity-50 transition-opacity duration-300">
            <span class="text-white text-xs font-semibold">Cambiar foto</span>
          </div>
          <input type="file" accept="image/*" class="absolute inset-0 w-full h-full opacity-0"
            @change="handleProfileImageChange" />
        </div>
      </div>

      <div class="mx-5  ">
        <TabView>
          <TabPanel header="Perfil" class="border-4">
            <section class="mx-2 mb-20">
              <profileUpdateForm />
            </section>
          </TabPanel>
          <TabPanel header="Contraseña">
            <section class="mx-2 mb-20">
              <passwordUpdateForm />
            </section>
          </TabPanel>
          <TabPanel header="Resumen de Postulaciones">
            <section class="mx-2 mb-20">
              <ApplicationSumary />
            </section>
          </TabPanel>
        </TabView>
      </div>
    </div>
  </div>
</template>

<script setup>
import {useUserStore} from '@/stores/userStore'
import { useAuthStore } from '@/stores/auth';
import { onMounted, ref } from 'vue'

const authUser = useAuthStore()
const userStore = useUserStore()
const bannerImage = ref('');
const profileImage = ref('');
onMounted(async () => {
  try {
    const response = await authUser.fetchUser();
    const studentData = response;
    const bannerObj = studentData.multimedia.find(item => item.Tipo === 'Banner');
    bannerImage.value = bannerObj ? bannerObj.Nombre : 'default-banner.jpg';
    const profileObj = studentData.multimedia.find(item => item.Tipo === 'Perfil');
    profileImage.value = profileObj ? profileObj.Nombre : 'default-profile.jpg';

  } catch (error) {
    console.error('Error al obtener los datos del estudiante:', error);
  }
});
const handleBannerImageChange = async (event) => {
  const file = event.target.files[0];
  if (file) {
    const formData = new FormData();
    formData.append('Imagen', file);
    formData.append('Tipo', 'Banner');
    try {
      const response = await userStore.updateImageStudent(formData);
      bannerImage.value = response.multimedia.Nombre;
      console.log('URL del banner:', bannerImage.value);
    } catch (error) {
      console.error('Error al actualizar el banner:', error);
    } finally {
      event.target.value = null;
    }
  }
};

const handleProfileImageChange = async (event) => {
  const file = event.target.files[0];
  if (file) {
    const formData = new FormData();
    formData.append('Imagen', file);
    formData.append('Tipo', 'Perfil');
    try {
      const response = await userStore.updateImageStudent(formData);
      profileImage.value = response.multimedia.Nombre;
      console.log('URL de la foto de perfil:', profileImage.value);
    } catch (error) {
      console.error('Error al actualizar la foto de perfil:', error);
    } finally {
      event.target.value = null;
    }
  }
};

</script>

<style scoped></style>