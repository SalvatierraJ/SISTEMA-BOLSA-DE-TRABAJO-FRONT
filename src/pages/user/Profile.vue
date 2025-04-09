<template>
  <div class="bg-gray-100 min-h-80 mx-1/2 flex justify-center items-center">
    <div class="bg-white w-full md:w-full my-10 mx-2 rounded-xl shadow-xl overflow-hidden md:mx-30">
      <div class="relative h-48 overflow-hidden rounded-lg m-2 pb-10"> 
        <div class="absolute inset-0 w-full h-35">
          <img
          src="https://images.unsplash.com/photo-1522199710521-72d69614c702?fit=crop&w=1200&q=80"
          alt="Banner de perfil"
          class="w-full h-full object-cover rounded-lg" />
        </div>
        
        <div class="absolute left-7 bottom-0 w-28 h-28 rounded-full overflow-hidden border-4 border-gray-200 shadow-md bg-white z-10 ml-2">
          <img
            src="https://randomuser.me/api/portraits/women/44.jpg"
            alt="Foto de Perfil"
            class="w-full h-full object-cover"
          />
        </div>
      </div>
      <section class="mx-2 md:mx-10">
        <profileUpdateForm />
      </section>
      <section class="mx-2 pb-20 md:mx-10">
        <passwordUpdateForm />
      </section>
    </div>
  </div>
</template>

<script>
import profileUpdateForm from '@/components/user/Forms/profileUpdateForm.vue';
import passwordUpdateForm from '@/components/user/Forms/passwordUpdateForm.vue';
export default {
  name: 'ProfileCard',
  components: {
    profileUpdateForm,
    passwordUpdateForm
  },
}
</script>