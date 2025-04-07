<template>
    <nav class="bg-white shadow-md md:px-10">
      <div class="container mx-auto px-3 py-4 flex justify-between items-center">
        <h1 class="text-2xl font-bold text-blue-600">🎓 Pasantías UTEPSA</h1>
  
        <!-- Botón del menú móvil -->
        <div class="md:hidden">
          <button @click="toggleMenu" class="text-black focus:outline-none">
            <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 6h16M4 12h16m-7 6h7"></path>
            </svg>
          </button>
        </div>
  
        <!-- Links del menú principal -->
        <div class="hidden md:flex items-center space-x-4">
          <router-link to="/" class="text-gray-700 hover:text-blue-600 px-4">Inicio</router-link>
          <router-link to="/internships" class="text-gray-700 hover:text-blue-600 px-4">Pasantías</router-link>
          <router-link to="/companies" class="text-gray-700 hover:text-blue-600 px-4">Empresas</router-link>
          <router-link to="/testimonials" class="text-gray-700 hover:text-blue-600 px-4">Testimonios</router-link>
          <router-link to="/faq" class="text-gray-700 hover:text-blue-600 px-4">FAQ</router-link>
          <a href="#" class="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition" @click="toggleLogin" ref="loginButton">Login</a>
        </div>
      </div>
  
      <!-- Mostrar el componente de Login con una transición -->
      <div class="flex justify-end">
        <transition name="fade">
          <Login v-show="isLogin" class="absolute z-10 flex mt-0.5 px-10 bg-white shadow-2xl" ref="login" />
        </transition>
      </div>
  
      <!-- Menú desplegable para móviles -->
      <div v-if="isMenuOpen" class="md:hidden bg-white shadow-md">
        <router-link to="/" class="text-gray-700 hover:text-blue-600 px-4">Inicio</router-link>
        <router-link to="/internships" class="text-gray-700 hover:text-blue-600 px-4">Pasantías</router-link>
        <router-link to="/companies" class="text-gray-700 hover:text-blue-600 px-4">Empresas</router-link>
        <router-link to="/testimonials" class="text-gray-700 hover:text-blue-600 px-4">Testimonios</router-link>
        <router-link to="/faq" class="text-gray-700 hover:text-blue-600 px-4">FAQ</router-link>
        <a href="#" class="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition">Login</a>
      </div>
    </nav>
  </template>
  
  <script>
  // import { RouterLink } from 'vue-router';
  import Login from "@/components/user/UI/Login_flotante.vue";
  
  export default {
    name: 'Navbar',
    
    data() {
      return {
        isMenuOpen: false,
        isLogin: false,
      };
    },
    mounted() {
      // Agregar el event listener después de que el DOM se haya actualizado
      this.$nextTick(() => {
        document.addEventListener('click', this.handleClickOutside);
      });
    },
    beforeDestroy() {
      // Eliminar el event listener cuando el componente se destruya
      document.removeEventListener('click', this.handleClickOutside);
    },
    methods: {
      toggleMenu() {
        this.isMenuOpen = !this.isMenuOpen;
      },
      toggleLogin() {
        this.isLogin = !this.isLogin;
      },
      handleClickOutside(event) {
        const loginElement = this.$refs.login ? this.$refs.login.$el : null; // Accede al DOM del componente Login
        const loginButton = this.$refs.loginButton; // Accede al botón de Login
  
        // Verifica si el clic no ocurrió dentro del componente Login ni en el botón de Login
        if (loginElement && loginButton && !loginElement.contains(event.target) && !loginButton.contains(event.target)) {
          this.isLogin = false; // Cerrar el login cuando se hace clic fuera
        }
      }
    },
    components: {
      Login
    },
  };
  </script>
  
  <style scoped>
  /* Estilos de la transición */
  .fade-enter-active, .fade-leave-active {
    transition: opacity 0.5s;
  }
  .fade-enter, .fade-leave-to /* .fade-leave-active en <2.1.8 */ {
    opacity: 0;
  }
  </style>
  